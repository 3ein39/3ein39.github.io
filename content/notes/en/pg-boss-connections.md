---
title: The job queue that ate our test database
summary: Our API tests kept failing with "too many clients". The cause wasn't the database pool everyone suspects. It was pg-boss, a job queue that lives inside Postgres.
date: '2026-12-17'
tags: [postgres, testing, nestjs, interactive]
---

For a while at Wisemen, the API test job in CI failed at random. Some runs stopped with this error from Postgres:

```text
error: sorry, too many clients already
```

After that, the run either failed or hung until the 10-minute timeout cancelled it. It wasn't caused by any one pull request, and pressing re-run usually made it pass. That kind of flaky test is easy to live with and teaches everyone to ignore red builds, so I went looking for the cause.

## What pg-boss is

[pg-boss](https://github.com/timgit/pg-boss) is a job queue built on Postgres. Instead of running Redis next to the database, jobs are rows in a table. A worker claims the next job with `SELECT … FOR UPDATE SKIP LOCKED`, which skips rows another worker has already locked, so two workers never take the same job and neither waits for the other.

The nice part is that a job can be created in the same transaction as the data it's about. If the transaction rolls back, the job disappears with it. There's no "saved the order but lost the email job" bug.

The part that matters for this story: **every pg-boss instance opens its own connection pool**, separate from the app's own pool. By default that pool can grow to 10 connections, and pg-boss keeps some of them busy in the background with polling and maintenance, even when no job ever runs.

## My first guess was wrong

Our NestJS tests run through a shared harness. When a test file needs a module with overridden providers, the harness builds a Nest app for it and keeps that app for the rest of the run, so other files using the same setup can reuse it.

My first report said each of those apps had its own database pool, and 40 test files later Postgres was full. A teammate who knows the harness well corrected me: the apps share one database connection, and each test runs inside a transaction that gets rolled back. The app pool wasn't the problem.

pg-boss was. Each of those apps also started its own pg-boss, with its own pool, and nothing stopped it until the whole run ended.

## Watching the connections pile up

Postgres has a default limit of 100 connections and keeps 3 of them for superusers. Here's a simplified model of a test run. Each finished test file leaves its pg-boss running:

::pool-meter
::

Switch to **Close each app after its file** and run it again. The count never grows, because each pg-boss stops before the next file starts its own.

::callout{type="note"}
It was flaky rather than always red because the peak depends on timing: how many apps are still holding connections at the same moment, and how many tests run in parallel. Most runs stayed just under the limit.
::

## Measuring instead of guessing

After getting the cause wrong once, I wanted numbers before claiming anything. Postgres has a row for every open connection in `pg_stat_activity`, and pg-boss names its connections `pgboss`, so one query splits them by owner:

```sql
SELECT
    CASE WHEN application_name LIKE 'pgboss%' THEN 'pg-boss' ELSE 'other' END AS owner,
    count(*)
FROM pg_stat_activity
WHERE datname = current_database()
GROUP BY owner;
```

Running that repeatedly while the suite ran gave the peak, split by owner, before and after the fix.

## The fix

Close each app when its test file finishes. Closing a Nest app runs its shutdown hooks, and the module that owns pg-boss stops it there. `stop()` closes pg-boss's pool by default:

```ts
@Injectable()
export class JobQueue implements OnModuleInit, OnModuleDestroy {
    private readonly boss = new PgBoss(process.env.DATABASE_URL)

    async onModuleInit() {
        await this.boss.start()
    }

    async onModuleDestroy() {
        await this.boss.stop() // also closes pg-boss's own pool
    }
}
```

```ts
afterAll(async () => {
    await app.close() // runs onModuleDestroy, so pg-boss stops
})
```

The results, at the peak of each run:

| Suite | Before | After |
| --- | --- | --- |
| Project template, 395 tests | 26 connections, 14.8 s | 4–5 connections, about 8 s |
| A client project, 5,901 tests | 92 connections (91 from pg-boss) | 4 connections (3 from pg-boss) |

The template's suite also got almost twice as fast, because it stopped carrying dozens of idle background workers.

## Why not the easier fixes

There were two other options on the table:

- **Smaller pools in the test config.** That lowers the slope of the line, but it still climbs with every new test file.
- **Raising `max_connections` on the CI database.** That moves the limit, and the suite walks into it again a few months later.

Both treat the symptom. Closing what you open fixes the leak itself, and it keeps the test environment closer to production, where an app starts once and shuts down cleanly.

::callout{type="tip"}
Anything that opens its own pool (a job queue, a cache client, a second ORM connection) needs a shutdown hook, and tests need to call it. If a library lets you set `application_name`, set it: `pg_stat_activity` then tells you who owns every connection.
::

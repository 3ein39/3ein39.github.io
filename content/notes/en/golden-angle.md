---
title: Why sunflower seeds never line up
summary: The seed field on my homepage follows one rule from nature. Here is why that rule, and only that rule, packs seeds without gaps.
date: '2026-12-16'
tags: [algorithms, maths, interactive]
---

The dots around my photo on the homepage follow a single rule. Place a seed, turn by a fixed angle, step a little further out, place the next seed. Repeat 500 times.

Sunflowers grow their seeds the same way, from the centre outwards. The interesting part is the angle. Most angles produce a messy pattern full of gaps, and one produces the tightest packing there is.

## Simple angles make spokes

Say the plant turns half a circle between seeds. Seed 2 lands opposite seed 1, seed 3 lands back where seed 1 was, and every seed after that falls on the same line. You get two straight spokes and a lot of wasted space.

The same thing happens with any angle that is a simple fraction of a turn. A third of a turn (120°) gives three spokes. Two fifths of a turn (144°) gives five. Try it:

::angle-explorer
::

::callout{type="note"}
An angle doesn't need to be exactly a simple fraction to look bad. 135° is three eighths of a turn and makes eight spokes, and angles close to it make spirals that look almost straight.
::

## The angle that avoids every fraction

So the best angle is the one that stays as far as possible from every simple fraction. Mathematicians have a precise answer for that: the golden ratio, φ ≈ 1.618. Written as a continued fraction it is 1 + 1/(1 + 1/(1 + …)), all ones, which makes it the number that fractions approximate worst.

Turn by the golden fraction of a circle, 360° × (1 − 1/φ) ≈ 137.5°, and no seed ever lines up with an earlier one. Each new seed lands in the largest gap left.

::callout{type="tip"}
Count the spirals in a real sunflower head and you usually get two neighbouring Fibonacci numbers, like 34 and 55. On my homepage the coloured seeds are every 21st, 34th and 55th seed, which is why they trace spirals.
::

## Why a developer cares

The same trick spreads things out evenly whenever you add them one at a time without knowing how many there will be: picking chart colours by stepping the hue by the golden angle, or placing sample points on a sphere. It's a small rule with no special cases, the kind of solution I like most.

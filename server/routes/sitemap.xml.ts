import { queryCollection } from '@nuxt/content/server'

// Built at `nuxt generate` time (see nitro.prerender in nuxt.config.ts), so new notes
// appear in the sitemap without editing it by hand.
const SITE = 'https://husseinhany.dev'

interface Entry {
    en?: string
    ar?: string
}

const urlBlock = (loc: string, entry: Entry): string => {
    const alternates = [
        entry.en ? `        <xhtml:link rel="alternate" hreflang="en" href="${SITE}${entry.en}" />` : '',
        entry.ar ? `        <xhtml:link rel="alternate" hreflang="ar" href="${SITE}${entry.ar}" />` : '',
        entry.en ? `        <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${entry.en}" />` : '',
    ].filter(Boolean)
    return `    <url>\n        <loc>${SITE}${loc}</loc>\n${alternates.join('\n')}\n    </url>`
}

export default defineEventHandler(async (event) => {
    const notes = await queryCollection(event, 'notes').where('draft', '=', false).select('path').all()

    // Group the two language versions of each note by slug.
    const bySlug = new Map<string, Entry>()
    for (const { path } of notes) {
        const [, , locale, slug] = path.split('/')
        if (!slug || (locale !== 'en' && locale !== 'ar')) continue
        const entry = bySlug.get(slug) ?? {}
        entry[locale] = locale === 'en' ? `/notes/${slug}/` : `/ar/notes/${slug}/`
        bySlug.set(slug, entry)
    }

    const pages: Entry[] = [{ en: '/', ar: '/ar/' }, { en: '/notes/', ar: '/ar/notes/' }, ...bySlug.values()]
    const blocks = pages.flatMap((entry) =>
        [entry.en, entry.ar].filter((loc): loc is string => Boolean(loc)).map((loc) => urlBlock(loc, entry)),
    )

    setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${blocks.join('\n')}\n</urlset>\n`
})

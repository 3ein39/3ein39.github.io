import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// Notes live in content/notes/<locale>/<slug>.md. The same slug in both folders is the same
// note in two languages, which is how the language switch finds the translation.
export default defineContentConfig({
    collections: {
        notes: defineCollection({
            type: 'page',
            source: 'notes/**/*.md',
            schema: z.object({
                date: z.string(),
                summary: z.string(),
                tags: z.array(z.string()).default([]),
                draft: z.boolean().default(false),
            }),
        }),
    },
})

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { isSupportedLocale } from '~/constants/locales'
import type { PortfolioContent } from '~/types/portfolio'

export default defineEventHandler(async (event): Promise<PortfolioContent> => {
    const locale = getRouterParam(event, 'locale')

    if (!isSupportedLocale(locale)) {
        throw createError({
            statusCode: 404,
            statusMessage: `Locale "${locale}" is not supported`,
        })
    }

    const filePath = join(process.cwd(), 'server/data/portfolio', `${locale}.json`)
    const raw = await readFile(filePath, 'utf-8')

    setHeader(event, 'Content-Type', 'application/json; charset=utf-8')
    setHeader(event, 'Cache-Control', 'public, max-age=3600')

    return JSON.parse(raw) as PortfolioContent
})

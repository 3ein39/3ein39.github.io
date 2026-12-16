import { PortfolioController } from '~/controllers/portfolioController'

let controllerInstance: PortfolioController | undefined

export function usePortfolio(): PortfolioController {
    if (!controllerInstance) {
        controllerInstance = new PortfolioController()
    }

    return controllerInstance
}

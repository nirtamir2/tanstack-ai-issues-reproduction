import { createRouter } from '@tanstack/react-router'
import { startMockWorker } from './mocks'

// Import the generated route tree
import { routeTree } from './routeTree.gen'

// Create a new router instance
export const getRouter = async () => {
  await startMockWorker()

  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  })
}

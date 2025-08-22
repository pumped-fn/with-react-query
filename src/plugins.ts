import { meta, custom, type Core } from "@pumped-fn/core-next"
import type { QueryClient } from "@tanstack/react-query"

export const eagerLoad = meta(Symbol('eagerload'), custom<void>())
export const eagerLoadPlugin: Core.Plugin = {
  init: (scope, { registry }) => {
    for (const item of registry) {
      scope.resolve(item)
    }
  }
}

export const reactQueryPlugin: (queryClient: QueryClient) => Core.Plugin = (queryClient) => {
  return {
    init: (scope) => {
      scope.onChange((_, executor) => {
        queryClient.invalidateQueries({ queryKey: [executor] })
      })
    }
  }
}

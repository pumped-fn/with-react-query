import './App.css'

import { createScope } from "@pumped-fn/core-next"
import { QueryClient, QueryClientProvider, useSuspenseQuery } from "@tanstack/react-query"
import { eagerLoadPlugin, reactQueryPlugin } from './plugins'
import { counter, incrementCounterEffect, derivedValue } from './pumped'
import { Suspense } from 'react'

const queryClient = new QueryClient()
const scope = createScope({
  registry: [counter, incrementCounterEffect],
  plugins: [eagerLoadPlugin, reactQueryPlugin(queryClient)]
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense>
        <Content />
      </Suspense>
    </QueryClientProvider>
  )
}

function Content() {
  const resolvedCounter = useSuspenseQuery({
    queryKey: [derivedValue],
    queryFn: ({ queryKey }) => {
      const [key] = queryKey
      return scope.resolve(key)
    }
  })

  return <>
    <h1>{resolvedCounter.data}</h1>
  </>
}

export default App

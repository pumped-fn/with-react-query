import { provide, derive, name } from "@pumped-fn/core-next"
import { eagerLoad } from "./plugins"

export const counter = provide(() => 0)
export const incrementCounterEffect = derive(
  counter.static,
  (counterAccessor, ctl) => {

    const interval = setInterval(() => {
      counterAccessor.update(value => value + 1)
    }, 1000)

    ctl.cleanup(() => {
      clearInterval(interval)
    })
  }, eagerLoad())

export const derivedValue = derive(
  counter.reactive,
  counter => counter * 2,
  name('derivedValue'),
)
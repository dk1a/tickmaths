import { calculateTickRange, tickToPrice } from "@whetstone-research/doppler-sdk"

export function dopplerTicks(
  isToken0: boolean,
  startPrice: number,
  endPrice: number,
  tickSpacing: number,
  tokenDecimals: number,
  numeraireDecimals: number
) {
  if (isToken0) {
    // need to invert price and decimals
    return calculateTickRange(1 / startPrice, 1 / endPrice, tickSpacing, tokenDecimals, numeraireDecimals)
  } else {
    return calculateTickRange(startPrice, endPrice, tickSpacing, numeraireDecimals, tokenDecimals)
  }
}

export function dopplerTickToPrice(
  isToken0: boolean,
  tick: number,
  tokenDecimals: number,
  numeraireDecimals: number
) {
  const decimals0 = isToken0 ? tokenDecimals : numeraireDecimals
  const decimals1 = isToken0 ? numeraireDecimals : tokenDecimals
  return tickToPrice(tick, decimals0, decimals1, isToken0)
}
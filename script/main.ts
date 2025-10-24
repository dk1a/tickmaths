import { calculateTickRange, customTickToPrice } from "../src/custom"
import { dopplerTicks, dopplerTickToPrice } from "../src/doppler"
import { uniswapTicks, uniswapTickToPrice } from "../src/uniswap"

interface AuctionParams {
  isToken0: boolean
  startPrice: number
  endPrice: number
  tickSpacing: number
  tokenDecimals: number
  numeraireDecimals: number
}

const paramsArray: AuctionParams[] = [
  {
    isToken0: false,
    startPrice: 0.005,
    endPrice: 0.02,
    tickSpacing: 30,
    tokenDecimals: 18,
    numeraireDecimals: 18
  },
  {
    isToken0: true,
    startPrice: 0.005,
    endPrice: 0.02,
    tickSpacing: 30,
    tokenDecimals: 18,
    numeraireDecimals: 18
  },
  {
    isToken0: false,
    startPrice: 0.005,
    endPrice: 0.02,
    tickSpacing: 30,
    tokenDecimals: 18,
    numeraireDecimals: 6
  },
  {
    isToken0: true,
    startPrice: 0.005,
    endPrice: 0.02,
    tickSpacing: 30,
    tokenDecimals: 18,
    numeraireDecimals: 6
  },
]

console.log("[[isToken0-startPrice-endPrice]]")
console.log("[[tickSpacing-tokenDecimals-numeraireDecimals]]")
for (const { isToken0, startPrice, endPrice, tickSpacing, tokenDecimals, numeraireDecimals } of paramsArray) {
  console.log(`\n[[${isToken0}${isToken0 ? 0 : 1}-${startPrice}-${endPrice}]]`)
  console.log(`[[${tickSpacing}-${tokenDecimals}-${numeraireDecimals}]]`)

  const custom = calculateTickRange(
    isToken0,
    startPrice,
    endPrice,
    tickSpacing,
    tokenDecimals,
    numeraireDecimals
  )
  console.log(`(custm): ${custom.startTick} ${custom.endTick}`)

  const uni = uniswapTicks(
    isToken0,
    startPrice,
    endPrice,
    tickSpacing,
    tokenDecimals,
    numeraireDecimals
  )
  console.log(`(unisw): ${uni.startTick} ${uni.endTick}`)

  const dop = dopplerTicks(
    isToken0,
    startPrice,
    endPrice,
    tickSpacing,
    tokenDecimals,
    numeraireDecimals
  )
  console.log(`(doppl): ${dop.startTick} ${dop.endTick}`)

  const customReversed = {
    startPrice: customTickToPrice(isToken0, custom.startTick, tokenDecimals, numeraireDecimals),
    endPrice: customTickToPrice(isToken0, custom.endTick, tokenDecimals, numeraireDecimals),
  }
  console.log(`(custm): ${customReversed.startPrice} ${customReversed.endPrice}`)

  const uniReversed = {
    startPrice: uniswapTickToPrice(isToken0, uni.startTick, tokenDecimals, numeraireDecimals),
    endPrice: uniswapTickToPrice(isToken0, uni.endTick, tokenDecimals, numeraireDecimals),
  }
  console.log(`(unisw): ${uniReversed.startPrice} ${uniReversed.endPrice}`)

  const dopReversed = {
    startPrice: dopplerTickToPrice(isToken0, dop.startTick, tokenDecimals, numeraireDecimals),
    endPrice: dopplerTickToPrice(isToken0, dop.endTick, tokenDecimals, numeraireDecimals),
  }
  console.log(`(doppl): ${dopReversed.startPrice} ${dopReversed.endPrice}`)
}
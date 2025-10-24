import { priceToClosestTick, tickToPrice } from "@uniswap/v4-sdk";
import { Price, Token } from "@uniswap/sdk-core";
import Decimal from "decimal.js";

function fractionToBigInts(fraction: number) {
  const decimal = new Decimal(fraction)
  const [numerator, denominator] = decimal.toFraction()
  return [BigInt(numerator.toString()), BigInt(denominator.toString())]
}

// Price is numeraire/token
function priceToObject(price: number, token: Token, numeraire: Token) {
  const [numerator, denominator] = fractionToBigInts(price)
  const tokenAmount = BigInt(denominator.toString()) * 10n ** BigInt(token.decimals)
  const numeraireAmount = BigInt(numerator.toString()) * 10n ** BigInt(numeraire.decimals)

  return new Price(token, numeraire, tokenAmount.toString(), numeraireAmount.toString())
}

function getCurrencies(isToken0: boolean, tokenDecimals: number, numeraireDecimals: number) {
  const fakeCurrency0 = "0x0000000000000000000000000000000000000000"
  const fakeCurrency1 = "0xffffffffffffffffffffffffffffffffffffffff"

  const token = new Token(0, isToken0 ? fakeCurrency0 : fakeCurrency1, tokenDecimals)
  const numeraire = new Token(0, isToken0 ? fakeCurrency1 : fakeCurrency0, numeraireDecimals)

  return { token, numeraire }
}

export function uniswapTicks(
  isToken0: boolean,
  startPrice: number,
  endPrice: number,
  tickSpacing: number,
  tokenDecimals: number,
  numeraireDecimals: number
) {
  const { token, numeraire } = getCurrencies(isToken0, tokenDecimals, numeraireDecimals)

  const startPriceObj = priceToObject(startPrice, token, numeraire)
  const endPriceObj = priceToObject(endPrice, token, numeraire)

  const startTick = Math.floor(priceToClosestTick(endPriceObj) / tickSpacing) * tickSpacing
  const endTick = Math.ceil(priceToClosestTick(startPriceObj) / tickSpacing) * tickSpacing

  return { startTick, endTick }
}

export function uniswapTickToPrice(
  isToken0: boolean,
  tick: number,
  tokenDecimals: number,
  numeraireDecimals: number
) {
  const { token, numeraire } = getCurrencies(isToken0, tokenDecimals, numeraireDecimals)

  const priceObj = tickToPrice(token, numeraire, tick)
  return priceObj.toFixed(18)
}
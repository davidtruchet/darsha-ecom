import type { CheckoutLine } from './types'

export const normalizeDiscountCode = (code: string) => code.trim().toUpperCase()

export const isDiscountCode = (code: unknown): code is string =>
  typeof code === 'string' && /^[A-Z0-9_-]{1,64}$/.test(code)

export const calculateDiscount = (subtotal: number, percentage: number) =>
  Math.round((subtotal * percentage) / 100)

export function discountedPaymentItems(lines: CheckoutLine[], percentage: number) {
  let subtotal = 0
  return lines.flatMap((line) => {
    const gross = line.quantity * line.unitPrice
    const previousDiscount = calculateDiscount(subtotal, percentage)
    subtotal += gross
    const net = gross - (calculateDiscount(subtotal, percentage) - previousDiscount)

    // Split a line when its discounted total does not divide evenly into cents per unit.
    const unitPrice = Math.floor(net / line.quantity)
    const remainder = net % line.quantity
    return [
      { quantity: line.quantity - remainder, unitPrice },
      { quantity: remainder, unitPrice: unitPrice + 1 },
    ]
      .filter((item) => item.quantity > 0 && item.unitPrice > 0)
      .map((item) => ({
        id: `${line.product}:${line.variant || ''}:${item.unitPrice}`,
        title: line.title,
        quantity: item.quantity,
        unit_price: item.unitPrice / 100,
        currency_id: 'UYU',
      }))
  })
}

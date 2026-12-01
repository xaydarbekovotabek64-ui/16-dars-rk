export const COLOR_MAP = {
  black: { label: 'Black', hex: '#191C1F', border: '#191C1F' },
  white: { label: 'White', hex: '#FFFFFF', border: '#D1D5DB' },
  blue: { label: 'Blue', hex: '#2DA5F3', border: '#2DA5F3' },
  red: { label: 'Red', hex: '#EE5858', border: '#EE5858' },
  silver: { label: 'Silver', hex: '#C4C9CE', border: '#9CA3AF' },
  green: { label: 'Green', hex: '#2DB224', border: '#2DB224' },
  gold: { label: 'Gold', hex: '#EAB308', border: '#CA8A04' },
}

export function getColorMeta(colorName) {
  const key = String(colorName || '').toLowerCase()
  return (
    COLOR_MAP[key] || {
      label: colorName,
      hex: key || '#9CA3AF',
      border: '#D1D5DB',
    }
  )
}

export function getDiscountPercent(product) {
  if (typeof product.off === 'number' && product.off > 0) {
    return product.off
  }
  if (typeof product.oldPrice === 'number' && product.oldPrice > product.price) {
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
  }
  return 0
}

export function formatPrice(amount) {
  return `$${Number(amount).toLocaleString('en-US')}`
}

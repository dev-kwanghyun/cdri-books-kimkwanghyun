export function formatPrice(price: number) {
    return `${price.toLocaleString('ko-KR')}원`
}

export function joinNames(names: string[]) {
    return names.filter(Boolean).join(', ')
}

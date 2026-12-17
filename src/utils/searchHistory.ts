export const MAX_SEARCH_HISTORY = 8

function toSearchKey(text: string) {
    return text.trim().toLowerCase()
}

export function addSearchHistory(history: string[], searchText: string, max = MAX_SEARCH_HISTORY) {
    return [searchText, ...history.filter((item) => item !== searchText)].slice(0, max)
}

export function removeSearchHistory(history: string[], searchText: string) {
    return history.filter((item) => item !== searchText)
}

export function filterSearchHistory(history: string[], searchText: string) {
    const keyword = toSearchKey(searchText)
    if (!keyword) return history

    return history.filter((item) => {
        const itemKey = toSearchKey(item)
        return itemKey !== keyword && itemKey.includes(keyword)
    })
}

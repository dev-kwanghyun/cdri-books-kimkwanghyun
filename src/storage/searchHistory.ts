export const SEARCH_HISTORY_STORAGE_KEY = 'book-search:search-history'

export function readSearchHistory(): string[] {
    try {
        const saved = JSON.parse(localStorage.getItem(SEARCH_HISTORY_STORAGE_KEY) ?? '[]')
        return Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : []
    } catch {
        return []
    }
}

export function writeSearchHistory(history: string[]) {
    localStorage.setItem(SEARCH_HISTORY_STORAGE_KEY, JSON.stringify(history))
}

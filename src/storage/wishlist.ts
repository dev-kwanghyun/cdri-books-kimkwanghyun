import { getBookId } from '@/api/book'
import type { Book } from '@/api/book.types'

export const WISHLIST_STORAGE_KEY = 'wishList'

export function readWishlist(): Book[] {
    try {
        const saved = JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) ?? '[]')
        return Array.isArray(saved) ? saved : []
    } catch {
        return []
    }
}

export function writeWishlist(books: Book[]) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(books))
}

export function isWished(books: Book[], book: Book) {
    const id = getBookId(book)
    return books.some((wished) => getBookId(wished) === id)
}

export function toggleBook(books: Book[], book: Book) {
    if (!isWished(books, book)) return [book, ...books]
    const id = getBookId(book)
    return books.filter((wished) => getBookId(wished) !== id)
}

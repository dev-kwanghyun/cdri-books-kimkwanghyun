import type { BookSearchFilter } from '@/api/book.types'

export const bookKeys = {
    all: ['books'] as const,
    search: (filter: BookSearchFilter) => [...bookKeys.all, 'search', filter] as const,
}

export const wishlistKeys = {
    all: ['wishlist'] as const,
}

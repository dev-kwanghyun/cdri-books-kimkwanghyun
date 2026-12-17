import { kakaoFetch } from '@/api/client'
import type { Book, BookSearchParams, BookSearchResponse } from '@/api/book.types'

export const PAGE_SIZE = 10

export const MAX_PAGE = 50

export function searchBooks({ query, sort = 'accuracy', page = 1, size = PAGE_SIZE }: BookSearchParams, signal?: AbortSignal) {
    return kakaoFetch<BookSearchResponse>('/v3/search/book', {
        params: { query, sort, page, size },
        signal,
    })
}

export function getBookId(book: Book) {
    return book.isbn.trim() || book.url
}

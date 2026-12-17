import { useInfiniteQuery } from '@tanstack/react-query'
import { getBookId, MAX_PAGE, searchBooks } from '@/api/book'
import type { Book, BookSearchFilter } from '@/api/book.types'
import { bookKeys } from '@/queries/queryKeys'
import { isCommonError } from '@/api/commonError'

function uniqueBooks(books: Book[]) {
    const ids = new Set<string>()
    return books.filter((book) => {
        const id = getBookId(book)
        if (ids.has(id)) return false
        ids.add(id)
        return true
    })
}

export function useBookSearch(filter: BookSearchFilter) {
    const { data, error, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfiniteQuery({
        queryKey: bookKeys.search(filter),
        queryFn: ({ pageParam, signal }) => searchBooks({ ...filter, page: pageParam }, signal),
        initialPageParam: 1,
        getNextPageParam: (lastPage, _allPages, lastPageParam) =>
            lastPage.meta.is_end || lastPageParam >= MAX_PAGE ? undefined : lastPageParam + 1,
        enabled: filter.query.trim().length > 0,
        staleTime: 1000 * 60 * 5,
        select: (data) => ({
            books: uniqueBooks(data.pages.flatMap((page) => page.documents)),
            totalCount: data.pages[0]?.meta.total_count ?? 0,
        }),
    })

    return {
        data,
        error: isCommonError(error) ? null : error,
        isLoading,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    }
}

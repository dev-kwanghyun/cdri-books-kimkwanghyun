import { useEffect } from 'react'
import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Book } from '@/api/book.types'
import { wishlistKeys } from '@/queries/queryKeys'
import { isWished, readWishlist, toggleBook, WISHLIST_STORAGE_KEY, writeWishlist } from '@/storage/wishlist'

const wishlistQuery = queryOptions({
    queryKey: wishlistKeys.all,
    queryFn: readWishlist,
    staleTime: Infinity,
})

export function useWishlist() {
    return useQuery(wishlistQuery)
}

export function useIsWished(book: Book) {
    const { data = false } = useQuery({
        ...wishlistQuery,
        select: (wishlist) => isWished(wishlist, book),
    })
    return data
}

export function useToggleWish() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (book: Book) => {
            const nextWishlist = toggleBook(readWishlist(), book)
            writeWishlist(nextWishlist)
            return nextWishlist
        },
        onMutate: async (book) => {
            await queryClient.cancelQueries({ queryKey: wishlistKeys.all })
            const previous = queryClient.getQueryData<Book[]>(wishlistKeys.all) ?? []
            queryClient.setQueryData<Book[]>(wishlistKeys.all, toggleBook(previous, book))
            return { previous }
        },
        onError: (_error, _book, context) => {
            if (context) queryClient.setQueryData(wishlistKeys.all, context.previous)
        },
        onSettled: () => queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
    })
}

export function useWishlistSync() {
    const queryClient = useQueryClient()

    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key === WISHLIST_STORAGE_KEY) {
                queryClient.invalidateQueries({ queryKey: wishlistKeys.all })
            }
        }
        window.addEventListener('storage', handleStorage)
        return () => window.removeEventListener('storage', handleStorage)
    }, [queryClient])
}

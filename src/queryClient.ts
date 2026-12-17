import { QueryCache, QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/api/client'
import { handleCommonError } from '@/api/commonError'

const NO_RETRY_STATUS = [400, 401, 403, 429]

export function createQueryClient() {
    return new QueryClient({
        queryCache: new QueryCache({
            onError: handleCommonError,
        }),
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                retry: (failureCount, error) => {
                    if (error instanceof ApiError && NO_RETRY_STATUS.includes(error.status)) return false
                    return failureCount < 2
                },
            },
        },
    })
}

const BASE_URL = 'https://dapi.kakao.com'

export class ApiError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

export function hasApiKey() {
    return Boolean(import.meta.env.VITE_KAKAO_REST_API_KEY)
}

interface KakaoFetchOptions {
    params: Record<string, string | number | undefined>
    signal?: AbortSignal
}

export async function kakaoFetch<T>(path: string, { params, signal }: KakaoFetchOptions): Promise<T> {
    if (!hasApiKey()) {
        throw new ApiError(401, 'API 키가 설정되지 않았습니다. .env 파일을 확인해 주세요.')
    }

    const url = new URL(path, BASE_URL)
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== '') url.searchParams.set(key, String(value))
    })

    const response = await fetch(url, {
        headers: { Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}` },
        signal,
    })

    if (!response.ok) {
        const body = await response.json().catch(() => null)
        throw new ApiError(response.status, body?.message ?? '도서 정보를 불러오지 못했습니다.')
    }

    return response.json()
}

import { ApiError } from '@/api/client'

// 따로 기획서에는 없지만 있으면 좋을것 같아 공통 관련 에러 처리에 관한 로직을 추가하였습니다.
const COMMON_ERROR_MESSAGE: Record<number, string> = {
    // 401: '인증에 실패했습니다. API 키를 확인해 주세요.',
    403: '요청 권한이 없습니다.',
    429: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
}

const SERVER_ERROR_MESSAGE = '서버에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'

const NETWORK_ERROR_MESSAGE = '네트워크 연결을 확인해 주세요.'

export function getCommonErrorMessage(error: unknown) {
    if (error instanceof ApiError) {
        if (COMMON_ERROR_MESSAGE[error.status]) return COMMON_ERROR_MESSAGE[error.status]
        if (error.status >= 500) return SERVER_ERROR_MESSAGE
        return null
    }
    if (error instanceof TypeError) return NETWORK_ERROR_MESSAGE
    return null
}

export function isCommonError(error: unknown) {
    return getCommonErrorMessage(error) !== null
}

export function handleCommonError(error: unknown) {
    const message = getCommonErrorMessage(error)
    if (message) console.error(message)
}

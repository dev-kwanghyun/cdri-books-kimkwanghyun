import type { Book } from '@/api/book.types'

export type LikeButtonSize = 'sm' | 'md'

export interface LikeButtonProps {
    book: Book
    size?: LikeButtonSize
    className?: string
}

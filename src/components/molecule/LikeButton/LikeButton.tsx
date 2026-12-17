import likeFillIcon from '@/assets/icon/like_fill.svg'
import likeLineIcon from '@/assets/icon/like_line.svg'
import { useIsWished, useToggleWish } from '@/queries/useWishlist'
import type { LikeButtonProps, LikeButtonSize } from './LikeButton.types'

const sizeClass: Record<LikeButtonSize, string> = {
    sm: 'size-4',
    md: 'size-6',
}

function LikeButton({ book, size = 'md', className = '' }: LikeButtonProps) {
    const isLiked = useIsWished(book)
    const { mutate: toggleWish } = useToggleWish()

    return (
        <button
            type="button"
            aria-label={isLiked ? '찜 해제' : '찜하기'}
            aria-pressed={isLiked}
            className={`cursor-pointer ${className}`}
            onClick={() => toggleWish(book)}
        >
            <img src={isLiked ? likeFillIcon : likeLineIcon} alt="" className={sizeClass[size]} />
        </button>
    )
}

export default LikeButton

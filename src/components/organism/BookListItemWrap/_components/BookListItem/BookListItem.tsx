import Typography from '@/components/atom/Typography'
import Button from '@/components/atom/Button'
import downArrowIcon from '@/assets/icon/down_arrow.svg'
import LikeButton from '@/components/molecule/LikeButton'
import { formatPrice, joinNames } from '@/utils/format'
import type { BookListItemProps } from './BookListItem.types'

function BookListItem({ book, onToggle }: BookListItemProps) {
    const price = book.sale_price > 0 ? book.sale_price : book.price

    const handleBuy = () => {
        window.open(book.url, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="flex h-[100px] items-center border-b border-gray pr-4 pl-12">
            <div className="relative h-[68px] w-12 shrink-0">
                {book.thumbnail ? (
                    <img src={book.thumbnail} alt="" loading="lazy" className="size-full object-cover" />
                ) : (
                    <div className="size-full bg-light-gray" />
                )}
                <LikeButton book={book} size="sm" className="absolute top-0 right-0" />
            </div>
            <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
                <Typography.Title_3 className="truncate">{book.title}</Typography.Title_3>
                <Typography.Body_2 className="max-w-2/5 shrink-0 truncate text-secondary">{joinNames(book.authors)}</Typography.Body_2>
            </div>
            <Typography.Title_3 className="ml-4 shrink-0">{formatPrice(price)}</Typography.Title_3>
            <div className="ml-14 flex shrink-0 gap-2">
                <Button onClick={handleBuy}>
                    <Typography.Caption as="span">구매하기</Typography.Caption>
                </Button>
                <Button theme="secondary" onClick={onToggle} aria-expanded={false}>
                    <span className="flex items-center gap-[5px]">
                        <Typography.Caption as="span">상세보기</Typography.Caption>
                        <img src={downArrowIcon} alt="" className="translate-y-0.5" />
                    </span>
                </Button>
            </div>
        </div>
    )
}

export default BookListItem

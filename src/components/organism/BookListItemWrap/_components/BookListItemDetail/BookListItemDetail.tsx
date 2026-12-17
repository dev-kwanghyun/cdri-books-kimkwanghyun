import Typography from '@/components/atom/Typography'
import Button from '@/components/atom/Button'
import downArrowIcon from '@/assets/icon/down_arrow.svg'
import { formatPrice, joinNames } from '@/utils/format'
import LikeButton from '@/components/molecule/LikeButton'
import type { BookListItemDetailProps } from './BookListItemDetail.types'

function BookListItemDetail({ book, onToggle }: BookListItemDetailProps) {
    const hasSalePrice = book.sale_price > 0 && book.sale_price < book.price

    const handleBuy = () => {
        window.open(book.url, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="flex border-b border-gray pt-6 pr-4 pb-10 pl-[54px]">
            <div className="relative h-[280px] w-[210px] shrink-0">
                {book.thumbnail ? (
                    <img src={book.thumbnail} alt="" className="size-full object-cover" />
                ) : (
                    <div className="size-full bg-light-gray" />
                )}
                <LikeButton book={book} className="absolute top-2 right-2" />
            </div>
            <div className="ml-8 min-w-0 max-w-[360px] flex-1 pt-5">
                <div className="flex items-center gap-4">
                    <Typography.H3>{book.title}</Typography.H3>
                    <Typography.Caption_Medium className="max-w-2/5 shrink-0 truncate text-subtitle">{joinNames(book.authors)}</Typography.Caption_Medium>
                </div>
                <Typography.Body_2_Bold className="mt-4 leading-[26px]">책 소개</Typography.Body_2_Bold>
                <Typography.Small className="mt-3 leading-4 whitespace-pre-line">{book.contents}</Typography.Small>
            </div>
            <div className="ml-auto flex shrink-0 flex-col items-end justify-between">
                <Button theme="secondary" className="mt-0.5" onClick={onToggle} aria-expanded>
                    <span className="flex items-center gap-[5px]">
                        <Typography.Caption as="span">상세보기</Typography.Caption>
                        <img src={downArrowIcon} alt="" className="translate-y-0.5 rotate-180" />
                    </span>
                </Button>
                <div className="flex flex-col items-end gap-7">
                    <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                            <Typography.Tiny className="text-subtitle">원가</Typography.Tiny>
                            {hasSalePrice ? (
                                <Typography.H3 className="font-[350] line-through">
                                    {formatPrice(book.price)}
                                </Typography.H3>
                            ) : (
                                <Typography.H3>{formatPrice(book.price)}</Typography.H3>
                            )}
                        </div>
                        {hasSalePrice && (
                            <div className="flex items-center gap-2">
                                <Typography.Tiny className="text-subtitle">할인가</Typography.Tiny>
                                <Typography.H3>{formatPrice(book.sale_price)}</Typography.H3>
                            </div>
                        )}
                    </div>
                    <Button size="lg" onClick={handleBuy}>
                        <Typography.Caption as="span">구매하기</Typography.Caption>
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default BookListItemDetail

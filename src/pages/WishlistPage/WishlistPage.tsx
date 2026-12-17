import Typography from '@/components/atom/Typography'
import NoData from '@/components/molecule/NoData'
import BookListItemWrap from '@/components/organism/BookListItemWrap'
import { useWishlist } from '@/queries/useWishlist'
import { getBookId } from '@/api/book'

function WishlistPage() {
    const { data: wishlist = [] } = useWishlist()

    return (
        <div className="mx-auto max-w-[960px] pt-[104px]">
            <Typography.Title_2>내가 찜한 책</Typography.Title_2>
            <div className="mt-4 flex gap-4">
                <Typography.Body_2>찜한 책</Typography.Body_2>
                <Typography.Body_2>
                    총 <span className="text-(--color-primary)">{wishlist.length.toLocaleString()}</span>건
                </Typography.Body_2>
            </div>
            {wishlist.length === 0 ? (
                <div className="mt-[117px] flex justify-center">
                    <NoData>찜한 책이 없습니다.</NoData>
                </div>
            ) : (
                <ul className="mt-9">
                    {wishlist.map((book) => (
                        <li key={getBookId(book)}>
                            <BookListItemWrap book={book} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default WishlistPage

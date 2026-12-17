import { useSearchParams } from 'react-router-dom'
import Typography from '@/components/atom/Typography'
import NoData from '@/components/molecule/NoData'
import SearchSection from '@/components/organism/SearchSection'
import BookListItemWrap from '@/components/organism/BookListItemWrap'
import { useBookSearch } from '@/queries/useBookSearch'
import useIntersection from '@/hooks/useIntersection'
import { getBookId } from '@/api/book'

function SearchPage() {
    const [searchParams, setSearchParams] = useSearchParams()
    const searchText = searchParams.get('query') ?? ''
    const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useBookSearch({ query: searchText })
    console.log(data)
    const loadMoreRef = useIntersection<HTMLDivElement>(fetchNextPage, hasNextPage && !isFetchingNextPage)

    const books = data?.books ?? []
    const totalCount = data?.totalCount ?? 0

    return (
        <div className="mx-auto max-w-[960px] pt-[104px]">
            <SearchSection key={searchText} initialSearchText={searchText} onSearch={(query) => setSearchParams({ query })} />
            <div className="mt-6 flex gap-4">
                <Typography.Body_2>도서 검색 결과</Typography.Body_2>
                <Typography.Body_2>
                    총 <span className="text-(--color-primary)">{totalCount.toLocaleString()}</span>건
                </Typography.Body_2>
            </div>
            {isLoading ? null : books.length === 0 ? (
                <div className="mt-[120px] flex justify-center">
                    <NoData>검색된 결과가 없습니다.</NoData>
                </div>
            ) : (
                <>
                    <ul className="mt-9">
                        {books.map((book) => (
                            <li key={getBookId(book)}>
                                <BookListItemWrap book={book} />
                            </li>
                        ))}
                    </ul>
                    <div ref={loadMoreRef} />
                </>
            )}
        </div>
    )
}

export default SearchPage

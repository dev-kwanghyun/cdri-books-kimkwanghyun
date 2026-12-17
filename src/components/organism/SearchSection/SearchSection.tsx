import { useRef, useState, type FocusEvent, type FormEvent } from 'react'
import Typography from '@/components/atom/Typography'
import Button from '@/components/atom/Button'
import Search from '@/components/molecule/Search'
import useSearchHistory from '@/hooks/useSearchHistory'
import { filterSearchHistory } from '@/utils/searchHistory'
import SearchHistory from './_components/SearchHistory'
import type { SearchSectionProps } from './SearchSection.types'

function SearchSection({ initialSearchText = '', onSearch }: SearchSectionProps) {
    const [searchText, setSearchText] = useState(initialSearchText)
    const [isFocused, setIsFocused] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)
    const { history, addHistory, removeHistory } = useSearchHistory()

    const visibleHistory = filterSearchHistory(history, searchText)
    const isHistoryOpen = isFocused && visibleHistory.length > 0

    const search = (nextSearchText: string) => {
        const trimmedSearchText = nextSearchText.trim()
        if (!trimmedSearchText) return
        setSearchText(trimmedSearchText)
        addHistory(trimmedSearchText)
        onSearch(trimmedSearchText)
        setIsFocused(false)
        inputRef.current?.blur()
    }

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        search(searchText)
    }

    const handleRemove = (item: string) => {
        removeHistory(item)
        inputRef.current?.focus()
    }

    const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false)
    }

    return (
        <section className="flex flex-col gap-7">
            <Typography.Title_2>도서 검색</Typography.Title_2>
            <div className="flex items-center gap-4">
                <div className="relative h-[50px] w-[568px]" onFocus={() => setIsFocused(true)} onBlur={handleBlur}>
                    <div className="absolute inset-x-0 top-0 z-10 rounded-[25px] bg-light-gray">
                        <form onSubmit={handleSubmit}>
                            <Search
                                ref={inputRef}
                                placeholder="검색어를 입력하세요"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Escape' && inputRef.current?.blur()}
                            />
                        </form>
                        {isHistoryOpen && (
                            <SearchHistory items={visibleHistory} onSelect={search} onRemove={handleRemove} />
                        )}
                    </div>
                </div>
                <Button.Outline onClick={() => search(searchText)}>
                    <Typography.Body_2 as="span">상세검색</Typography.Body_2>
                </Button.Outline>
            </div>
        </section>
    )
}

export default SearchSection

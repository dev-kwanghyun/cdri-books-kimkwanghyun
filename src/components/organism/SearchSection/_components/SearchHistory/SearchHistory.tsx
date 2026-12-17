import closeIcon from '@/assets/icon/close.svg'
import type { SearchHistoryProps } from './SearchHistory.types'

function SearchHistory({ items, onSelect, onRemove }: SearchHistoryProps) {
    return (
        <ul className="flex flex-col gap-4 pt-2 pr-[25px] pb-7 pl-[51px]" onMouseDown={(e) => e.preventDefault()}>
            {items.map((item) => (
                <li key={item} className="flex items-center justify-between gap-4">
                    <button
                        type="button"
                        className="min-w-0 flex-1 truncate text-left text-caption text-subtitle"
                        onClick={() => onSelect(item)}
                    >
                        {item}
                    </button>
                    <button type="button" aria-label={`${item} 검색 기록 삭제`} onClick={() => onRemove(item)}>
                        <img src={closeIcon} alt="" className="size-6" />
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default SearchHistory

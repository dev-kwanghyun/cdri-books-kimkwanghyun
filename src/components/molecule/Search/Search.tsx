import type { ComponentProps } from 'react'
import searchIcon from '@/assets/icon/search.svg'

function Search({ type = 'search', className = '', ...props }: ComponentProps<'input'>) {
    return (
        <label className={`flex h-[50px] w-[480px] items-center gap-[11px] rounded-full bg-light-gray py-[10px] pl-[10px] ${className}`}>
            <img src={searchIcon} alt="" className="size-[30px]" />
            <input
                type={type}
                className="min-w-0 flex-1 bg-transparent text-caption outline-none placeholder:text-subtitle [&::-webkit-search-cancel-button]:hidden"
                {...props}
            />
        </label>
    )
}

export default Search

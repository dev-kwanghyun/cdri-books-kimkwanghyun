import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Typography from '@/components/atom/Typography'
import Tab from '@/components/molecule/Tab'

function Header() {
    const location = useLocation()
    const [lastSearch, setLastSearch] = useState(location.search)

    if (location.pathname === '/' && location.search !== lastSearch) {
        setLastSearch(location.search)
    }

    return (
        <header className="grid h-20 grid-cols-[1fr_auto_1fr] items-center px-[min(160px,8vw)] py-4">
            <Typography.Title_1 className="whitespace-nowrap">CERTICOS BOOKS</Typography.Title_1>
            <nav className="flex gap-14">
                <Tab to={{ pathname: '/', search: lastSearch }}>도서 검색</Tab>
                <Tab to="/wishlist">내가 찜한 책</Tab>
            </nav>
        </header>
    )
}

export default Header

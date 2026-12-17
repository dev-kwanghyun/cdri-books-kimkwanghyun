import { Outlet } from 'react-router-dom'
import Header from '@/components/layout/Header'
import { useWishlistSync } from '@/queries/useWishlist'

function Layout() {
    useWishlistSync()

    return (
        <>
            <Header />
            <main className='mb-[300px]'>
                <Outlet />
            </main>
        </>
    )
}

export default Layout

import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import SearchPage from '@/pages/SearchPage'
import WishlistPage from '@/pages/WishlistPage'

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<SearchPage />} />
                <Route path="wishlist" element={<WishlistPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    )
}

export default App

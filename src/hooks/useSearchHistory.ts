import { useState } from 'react'
import { readSearchHistory, writeSearchHistory } from '@/storage/searchHistory'
import { addSearchHistory, removeSearchHistory } from '@/utils/searchHistory'

function useSearchHistory() {
    const [history, setHistory] = useState(readSearchHistory)

    const saveHistory = (nextHistory: string[]) => {
        writeSearchHistory(nextHistory)
        setHistory(nextHistory)
    }

    const addHistory = (searchText: string) => saveHistory(addSearchHistory(history, searchText))

    const removeHistory = (searchText: string) => saveHistory(removeSearchHistory(history, searchText))

    return { history, addHistory, removeHistory }
}

export default useSearchHistory

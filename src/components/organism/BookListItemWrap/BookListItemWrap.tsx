import { memo, useState } from 'react'
import BookListItem from './_components/BookListItem'
import BookListItemDetail from './_components/BookListItemDetail'
import type { BookListItemWrapProps } from './BookListItemWrap.types'

function BookListItemWrap({ book }: BookListItemWrapProps) {
    const [isOpen, setIsOpen] = useState(false)

    const toggle = () => setIsOpen((prev) => !prev)

    if (isOpen) {
        return <BookListItemDetail book={book} onToggle={toggle} />
    }

    return <BookListItem book={book} onToggle={toggle} />
}

export default memo(BookListItemWrap)

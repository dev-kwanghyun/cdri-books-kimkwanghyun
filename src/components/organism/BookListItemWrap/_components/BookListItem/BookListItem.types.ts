import type { Book } from '@/api/book.types'

export interface BookListItemProps {
    book: Book
    onToggle: () => void
}

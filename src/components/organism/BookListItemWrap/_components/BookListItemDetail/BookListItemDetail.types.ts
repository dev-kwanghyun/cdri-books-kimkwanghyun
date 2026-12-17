import type { Book } from '@/api/book.types'

export interface BookListItemDetailProps {
    book: Book
    onToggle: () => void
}

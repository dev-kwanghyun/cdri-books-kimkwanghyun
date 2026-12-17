export interface SearchHistoryProps {
    items: string[]
    onSelect: (item: string) => void
    onRemove: (item: string) => void
}

import Typography from '@/components/atom/Typography'
import bookIcon from '@/assets/icon/icon_book.png'
import type { NoDataProps } from './NoData.types'

function NoData({ children }: NoDataProps) {
    return (
        <div className="flex h-[120px] flex-col items-center justify-between">
            <img src={bookIcon} alt="" className="size-20" />
            <Typography.Caption className="text-center text-secondary">{children}</Typography.Caption>
        </div>
    )
}

export default NoData

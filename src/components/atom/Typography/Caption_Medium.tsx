import type { TypographyProps } from './Typography.types'

function Caption_Medium({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[14px] leading-[22px] font-medium tracking-[0] ${className}`} {...props} />
        <Tag className={`text-caption-medium ${className}`} {...props} />
    )
}

export default Caption_Medium

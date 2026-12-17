import type { TypographyProps } from './Typography.types'

function Caption({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[16px] leading-[16px] font-medium tracking-[0] ${className}`} {...props} />
        <Tag className={`text-caption ${className}`} {...props} />
    )
}

export default Caption

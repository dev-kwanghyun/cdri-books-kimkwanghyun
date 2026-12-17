import type { TypographyProps } from './Typography.types'

function H3({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[18px] leading-[26px] font-bold tracking-[0] ${className}`} {...props} />
        <Tag className={`text-h3 ${className}`} {...props} />
    )
}

export default H3

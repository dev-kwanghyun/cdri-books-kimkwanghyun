import type { TypographyProps } from './Typography.types'

function Title_3({ as: Tag = 'h3', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[18px] leading-[18px] font-bold tracking-[0] ${className}`} {...props} />
        <Tag className={`text-title-3 ${className}`} {...props} />
    )
}

export default Title_3

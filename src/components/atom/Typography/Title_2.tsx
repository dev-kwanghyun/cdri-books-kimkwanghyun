import type { TypographyProps } from './Typography.types'

function Title_2({ as: Tag = 'h2', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[22px] leading-[24px] font-bold tracking-[0] ${className}`} {...props} />
        <Tag className={`text-title-2 ${className}`} {...props} />
    )
}

export default Title_2

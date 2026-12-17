import type { TypographyProps } from './Typography.types'

function Title_1({ as: Tag = 'h1', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[24px] leading-[24px] font-bold tracking-[0] ${className}`} {...props} />
        <Tag className={`text-title-1 ${className}`} {...props} />
    )
}

export default Title_1

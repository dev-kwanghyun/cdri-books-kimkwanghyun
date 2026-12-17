import type { TypographyProps } from './Typography.types'

function Body_2({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[14px] leading-[14px] font-medium tracking-[0] ${className}`} {...props} />
        <Tag className={`text-body-2 ${className}`} {...props} />
    )
}

export default Body_2

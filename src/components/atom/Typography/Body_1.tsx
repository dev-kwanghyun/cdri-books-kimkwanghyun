import type { TypographyProps } from './Typography.types'

function Body_1({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[20px] leading-[20px] font-medium tracking-[0] ${className}`} {...props} />
        <Tag className={`text-body-1 ${className}`} {...props} />
    )
}

export default Body_1

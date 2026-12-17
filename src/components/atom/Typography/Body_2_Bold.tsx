import type { TypographyProps } from './Typography.types'

function Body_2_Bold({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[14px] leading-[14px] font-bold tracking-[0] ${className}`} {...props} />
        <Tag className={`text-body-2-bold ${className}`} {...props} />
    )
}

export default Body_2_Bold

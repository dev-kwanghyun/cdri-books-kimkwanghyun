import type { TypographyProps } from './Typography.types'

function Small({ as: Tag = 'p', className = '', ...props }: TypographyProps) {
    return (
        // <Tag className={`text-[10px] leading-[10px] font-medium tracking-[0] ${className}`} {...props} />
        <Tag className={`text-small ${className}`} {...props} />
    )
}

export default Small

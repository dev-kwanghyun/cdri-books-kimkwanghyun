import type { TypographyProps } from './Typography.types'

type TinySize = 'medium'

interface TinyProps extends TypographyProps {
    size?: TinySize
}

const sizeClass: Record<TinySize, string> = {
    // medium: 'text-[10px] leading-[22px] font-medium tracking-[0]',
    medium: 'text-tiny-medium',
}

function Tiny({ as: Tag = 'p', size = 'medium', className = '', ...props }: TinyProps) {
    return <Tag className={`${sizeClass[size]} ${className}`} {...props} />
}

export default Tiny

import type { HTMLAttributes } from 'react'

export type TypographyTag = 'p' | 'span' | 'h1' | 'h2' | 'h3'

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
    as?: TypographyTag
}

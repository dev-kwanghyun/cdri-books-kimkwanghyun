import type { HTMLAttributes, ReactNode } from 'react'
import type { NavLinkProps } from 'react-router-dom'

export interface TabProps extends Omit<NavLinkProps, 'className' | 'children'> {
    children: ReactNode
    textProps?: HTMLAttributes<HTMLParagraphElement>
}

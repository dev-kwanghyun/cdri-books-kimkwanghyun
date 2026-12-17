import type { ButtonHTMLAttributes } from 'react'

export type ButtonSize = 'md' | 'lg'

export type ButtonTheme = 'primary' | 'secondary'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    size?: ButtonSize
    theme?: ButtonTheme
}

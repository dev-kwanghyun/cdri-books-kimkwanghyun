import type { ButtonProps, ButtonSize, ButtonTheme } from './Button.types'

const sizeClass: Record<ButtonSize, string> = {
    // md: 'h-12 w-[115px] px-5 py-[13px] text-caption',
    // lg: 'h-12 w-60 px-5 py-[13px] text-caption',
    md: 'btn-md text-caption',
    lg: 'btn-lg text-caption',
}

const themeClass: Record<ButtonTheme, string> = {
    primary: 'bg-primary text-white',
    secondary: 'bg-light-gray text-secondary',
}

function Button({ size = 'md', theme = 'primary', type = 'button', className = '', ...props }: ButtonProps) {
    return (
        <button
            type={type}
            // className={`inline-flex items-center justify-center gap-[10px] rounded-lg ${sizeClass[size]} ${themeClass[theme]} ${className}`}
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg ${sizeClass[size]} ${themeClass[theme]} ${className}`}
            {...props}
        />
    )
}

export default Button

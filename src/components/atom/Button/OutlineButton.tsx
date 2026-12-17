import type { ButtonHTMLAttributes } from 'react'

function OutlineButton({ type = 'button', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            type={type}
            // className={`inline-flex h-[35px] items-center justify-center gap-[10px] rounded-lg border border-gray bg-white px-[10px] py-[5px] text-caption text-subtitle ${className}`}
            className={`inline-flex btn-outline items-center justify-center rounded-lg border border-gray bg-white text-body-2 text-subtitle ${className}`}
            {...props}
        />
    )
}

export default OutlineButton

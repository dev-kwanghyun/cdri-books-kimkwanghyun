import { NavLink } from 'react-router-dom'
import Typography from '@/components/atom/Typography'
import type { TabProps } from './Tab.types'

function Tab({ children, textProps, ...props }: TabProps) {
    return (
        <NavLink
            className={({ isActive }) => `inline-block border-b pb-2 ${isActive ? 'border-primary' : 'border-transparent'}`}
            {...props}
        >
            <Typography.Body_1 {...textProps}>
                {children}
            </Typography.Body_1>
        </NavLink>
    )
}

export default Tab

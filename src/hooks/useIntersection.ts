import { useEffect, useRef } from 'react'

function useIntersection<T extends Element>(onIntersect: () => void, isEnabled: boolean) {
    const ref = useRef<T>(null)

    useEffect(() => {
        const target = ref.current
        if (!target || !isEnabled) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) onIntersect()
            },
            { rootMargin: '0px' },
        )
        observer.observe(target)
        return () => observer.disconnect()
    }, [isEnabled])

    return ref
}

export default useIntersection

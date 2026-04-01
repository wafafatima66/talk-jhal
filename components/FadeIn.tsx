import React, { useEffect, useRef, useState } from 'react';

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'from-left' | 'from-right';
}

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, direction = 'up' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                // Update visibility continuously to allow animations to replay on scroll
                setIsVisible(entry.isIntersecting);
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        if (domRef.current) observer.observe(domRef.current);

        return () => observer.disconnect();
    }, []);

    let transformClass = 'translate-y-6 scale-[0.98]';
    if (direction === 'down') transformClass = '-translate-y-6 scale-[0.98]';
    if (direction === 'from-left') transformClass = '-translate-x-6 scale-[0.98]';
    if (direction === 'from-right') transformClass = 'translate-x-6 scale-[0.98]';

    return (
        <div
            ref={domRef}
            className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : `opacity-0 ${transformClass}`
                }`}
            style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
        >
            {children}
        </div>
    );
};

export default FadeIn;

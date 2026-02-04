import { HTMLAttributes, ReactNode } from 'react';
import styles from './Section.module.css';

interface SectionProps extends HTMLAttributes<HTMLElement> {
    children: ReactNode;
    className?: string;
    size?: 'small' | 'default' | 'large';
}

export default function Section({ children, className = '', size = 'default', ...props }: SectionProps) {
    const sizeClass = size === 'small' ? styles.sectionSmall : size === 'large' ? styles.sectionLarge : styles.section;

    return (
        <section className={`${sizeClass} ${className}`} {...props}>
            {children}
        </section>
    );
}

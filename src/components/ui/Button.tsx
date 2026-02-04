import Link from 'next/link';
import { ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
    children: ReactNode;
    href?: string;
    variant?: 'primary' | 'secondary' | 'outline';
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
}

export default function Button({
    children,
    href,
    variant = 'primary',
    className = '',
    onClick,
    type = 'button'
}: ButtonProps) {
    const variantClass = styles[variant];
    const combinedClassName = `${styles.button} ${variantClass} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={combinedClassName} onClick={onClick}>
            {children}
        </button>
    );
}

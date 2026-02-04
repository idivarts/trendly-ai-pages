import Link from 'next/link';
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonTypeProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
};

type AnchorTypeProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
};

type ButtonProps = (ButtonTypeProps | AnchorTypeProps) & {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    className?: string;
};

export default function Button({
    children,
    variant = 'primary',
    className = '',
    ...props
}: ButtonProps) {
    const variantClass = styles[variant];
    const combinedClassName = `${styles.button} ${variantClass} ${className}`;

    if (props.href) {
        return (
            <Link {...(props as AnchorTypeProps)} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    return (
        <button {...(props as ButtonTypeProps)} className={combinedClassName}>
            {children}
        </button>
    );
}

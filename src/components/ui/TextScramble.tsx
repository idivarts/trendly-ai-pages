"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface TextScrambleProps {
    children: string;
    className?: string;
    style?: React.CSSProperties;
    speed?: number;
    delay?: number;
}

export const TextScramble = ({
    children,
    className,
    style,
    speed = 0.5,
    delay = 0,
}: TextScrambleProps) => {
    const [displayText, setDisplayText] = useState("");
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

    useEffect(() => {
        let iteration = 0;
        let timer: NodeJS.Timeout;

        const startAnimation = () => {
            timer = setInterval(() => {
                setDisplayText(
                    children
                        .split("")
                        .map((letter, index) => {
                            if (index < iteration) {
                                return children[index];
                            }
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join("")
                );

                if (iteration >= children.length) {
                    clearInterval(timer);
                }

                iteration += speed; // Using a fractional increment for smoother effect on long text
            }, 30);
        };

        const delayTimer = setTimeout(startAnimation, delay * 1000);

        return () => {
            clearInterval(timer);
            clearTimeout(delayTimer);
        };
    }, [children, speed, delay]);

    return (
        <motion.span
            className={className}
            style={style}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            {displayText}
        </motion.span>
    );
};

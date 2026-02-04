"use client";

import { motion } from "framer-motion";

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    stagger?: number;
    duration?: number;
}

export const TextReveal = ({
    children,
    className,
    delay = 0,
    stagger = 0.015,
    duration = 0.6,
}: TextRevealProps) => {
    const characters = children.split("");

    const containerVariants = {
        hidden: { opacity: 1 }, // Keep container visible
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: stagger,
                delayChildren: delay,
            },
        },
    };

    const childVariants = {
        hidden: {
            opacity: 0,
            y: 10, // Reduced vertical offset
            scale: 0.95 // Subtle scale
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: duration,
                ease: [0.22, 1, 0.36, 1] as any,
            },
        },
    };

    return (
        <motion.span
            className={className}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{
                display: "inline-block",
                whiteSpace: "pre-wrap",
            }}
        >
            {characters.map((char, index) => (
                <motion.span
                    key={index}
                    variants={childVariants}
                    style={{
                        display: "inline-block",
                        willChange: "transform, opacity, filter" // Optimization
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </motion.span>
    );
};

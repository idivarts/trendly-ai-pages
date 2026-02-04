"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

interface ScrollRevealProps {
    children: ReactNode;
    width?: "fit-content" | "100%";
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    style?: React.CSSProperties;
}

export const ScrollReveal = ({
    children,
    width = "fit-content",
    className = "",
    delay = 0,
    direction = "up",
    style
}: ScrollRevealProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

    const getVariants = () => {
        const distance = 50;
        const initial: any = { opacity: 0 };
        const animate: any = { opacity: 1 };

        switch (direction) {
            case "up":
                initial.y = distance;
                animate.y = 0;
                break;
            case "down":
                initial.y = -distance;
                animate.y = 0;
                break;
            case "left":
                initial.x = distance;
                animate.x = 0;
                break;
            case "right":
                initial.x = -distance;
                animate.x = 0;
                break;
            case "none":
                initial.scale = 0.95;
                animate.scale = 1;
                break;
        }

        return { initial, animate };
    };

    const { initial, animate } = getVariants();

    return (
        <div ref={ref} style={{ width, ...style }} className={className}>
            <motion.div
                variants={{
                    hidden: initial,
                    visible: animate,
                }}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ duration: 0.6, delay: delay, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>
        </div>
    );
};

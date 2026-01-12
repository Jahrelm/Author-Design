import React from 'react';
import { motion } from 'framer-motion';

export const WavyBackground = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <svg
            className="absolute w-full h-full opacity-30"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
        >
            <motion.path
                d="M0 50 Q 25 60, 50 50 T 100 50 V 100 H 0 Z"
                fill="currentColor"
                className="text-accent"
                animate={{
                    d: [
                        "M0 50 Q 25 60, 50 50 T 100 50 V 100 H 0 Z",
                        "M0 50 Q 25 40, 50 50 T 100 50 V 100 H 0 Z",
                        "M0 50 Q 25 60, 50 50 T 100 50 V 100 H 0 Z",
                    ],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.path
                d="M0 50 Q 25 40, 50 50 T 100 50 V 100 H 0 Z"
                fill="currentColor"
                className="text-secondary"
                style={{ opacity: 0.5 }}
                animate={{
                    d: [
                        "M0 50 Q 25 40, 50 50 T 100 50 V 100 H 0 Z",
                        "M0 50 Q 25 60, 50 50 T 100 50 V 100 H 0 Z",
                        "M0 50 Q 25 40, 50 50 T 100 50 V 100 H 0 Z",
                    ],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </svg>
    </div>
);

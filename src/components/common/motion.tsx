/* eslint-disable react-refresh/only-export-components */
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

// Animation variants
export const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
};

export const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
};

export const fadeInDown = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

export const fadeInLeft = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
};

export const fadeInRight = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
};

export const scaleIn = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
};

// Stagger children animation
export const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

export const staggerItem = {
    initial: { opacity: 0, y: 20 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: 'easeOut' }
    },
};

// Default transition
export const defaultTransition = {
    duration: 0.3,
    ease: [0.25, 0.1, 0.25, 1], // Smooth easing
};

// Page transition wrapper
interface PageTransitionProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    className?: string;
}

export const PageTransition = ({ children, className = '', ...props }: PageTransitionProps) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={className}
        {...props}
    >
        {children}
    </motion.div>
);

// Fade wrapper
export const FadeIn = ({ children, className = '', delay = 0, ...props }: PageTransitionProps & { delay?: number }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay }}
        className={className}
        {...props}
    >
        {children}
    </motion.div>
);

// Slide up wrapper
export const SlideUp = ({ children, className = '', delay = 0, ...props }: PageTransitionProps & { delay?: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay }}
        className={className}
        {...props}
    >
        {children}
    </motion.div>
);

// Scale in wrapper
export const ScaleIn = ({ children, className = '', delay = 0, ...props }: PageTransitionProps & { delay?: number }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut', delay }}
        className={className}
        {...props}
    >
        {children}
    </motion.div>
);

import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { FileText, Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
    return (
        <>
            <Helmet>
                <title>404 - Page Not Found | DocsChat.AI</title>
            </Helmet>

            <div className="min-h-screen bg-background flex items-center justify-center px-4">
                <motion.div
                    className="text-center max-w-md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    {/* Logo */}
                    <motion.div
                        className="flex justify-center mb-8"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                    >
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                            <FileText className="h-8 w-8 text-primary" />
                        </div>
                    </motion.div>

                    {/* 404 Number */}
                    <motion.h1
                        className="text-8xl font-bold text-muted-foreground/20 mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        404
                    </motion.h1>

                    {/* Title */}
                    <motion.h2
                        className="text-2xl font-semibold mb-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.4 }}
                    >
                        Page not found
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        className="text-muted-foreground mb-8"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.4 }}
                    >
                        Sorry, the page you're looking for doesn't exist or has been moved.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center gap-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                    >
                        <Link to="/">
                            <Button className="gap-2">
                                <Home className="h-4 w-4" />
                                Go to Home
                            </Button>
                        </Link>
                        <Button
                            variant="outline"
                            className="gap-2"
                            onClick={() => window.history.back()}
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Go Back
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </>
    );
};

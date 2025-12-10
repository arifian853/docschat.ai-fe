import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme-toggle';
import {
    FileText,
    Brain,
    Zap,
    Shield,
    ArrowRight,
    Github,
    Upload,
    Search,
    Bot,
    MessageSquare,
    LayoutDashboard
} from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' }
};

const staggerContainer = {
    initial: {},
    animate: { transition: { staggerChildren: 0.1 } }
};

export const Home = () => {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const features = [
        {
            icon: <Upload className="h-6 w-6" />,
            title: "Multi-file Upload",
            description: "Upload multiple documents at once - PDFs, DOCs, TXTs, and more. Process them all simultaneously."
        },
        {
            icon: <Brain className="h-6 w-6" />,
            title: "Intelligent RAG",
            description: "Advanced Retrieval-Augmented Generation that understands context and provides accurate answers."
        },
        {
            icon: <Search className="h-6 w-6" />,
            title: "Smart Search",
            description: "Semantic search across all your documents. Find exactly what you need, when you need it."
        },
        {
            icon: <Bot className="h-6 w-6" />,
            title: "AI Agent",
            description: "Autonomous AI agent that can reason, plan, and execute complex queries across your knowledge base."
        },
        {
            icon: <Zap className="h-6 w-6" />,
            title: "Lightning Fast",
            description: "Optimized vector storage and retrieval for instant responses, even with large document sets."
        },
        {
            icon: <Shield className="h-6 w-6" />,
            title: "Secure & Private",
            description: "Your documents stay private. Enterprise-grade security with local processing options."
        }
    ];

    const steps = [
        {
            number: "01",
            title: "Upload Your Documents",
            description: "Drag and drop or select multiple files to upload to your personal knowledge base."
        },
        {
            number: "02",
            title: "AI Processes & Indexes",
            description: "Our AI automatically processes, chunks, and creates embeddings for all your documents."
        },
        {
            number: "03",
            title: "Ask Anything",
            description: "Start chatting with your documents. Get accurate, sourced answers instantly."
        }
    ];

    return (
        <>
            <Helmet>
                <title>DocsChat.AI | Home</title>
                <meta name="description" content="Upload multiple documents and chat with them using advanced AI. Powered by Retrieval-Augmented Generation." />
            </Helmet>

            <div className="min-h-screen bg-background">
                {/* Navigation */}
                <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                                    <FileText className="h-5 w-5 text-primary-foreground" />
                                </div>
                                <span className="text-xl font-semibold tracking-tight">DocsChat.AI</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ThemeToggle />
                                {isAuthenticated ? (
                                    <Link to="/dashboard">
                                        <Button className="gap-2">
                                            <LayoutDashboard className="h-4 w-4" />
                                            Dashboard
                                        </Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link to="/login">
                                            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                                                Sign In
                                            </Button>
                                        </Link>
                                        <Link to="/register">
                                            <Button className="gap-2">
                                                Get Started
                                                <ArrowRight className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative overflow-hidden py-20 sm:py-32">
                    {/* Subtle grid background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                    <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="mx-auto max-w-3xl text-center"
                            initial="initial"
                            animate="animate"
                            variants={staggerContainer}
                        >
                            <motion.div
                                className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground"
                                variants={fadeInUp}
                            >
                                <Zap className="h-4 w-4 text-foreground" />
                                <span>Powered by Advanced AI Technology</span>
                            </motion.div>
                            <motion.h1
                                className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                                variants={fadeInUp}
                            >
                                Chat with Your
                                <span className="block text-muted-foreground">Documents Intelligently</span>
                            </motion.h1>
                            <motion.p
                                className="mb-10 text-lg text-muted-foreground sm:text-xl"
                                variants={fadeInUp}
                            >
                                Upload multiple files and let our AI agent find insights, answer questions,
                                and help you navigate through your knowledge base with ease.
                            </motion.p>
                            <motion.div
                                className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                                variants={fadeInUp}
                            >
                                <Link to="/register">
                                    <Button size="lg" className="gap-2 px-8">
                                        Start for Free
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Button variant="outline" size="lg" className="gap-2 px-8">
                                    <Github className="h-4 w-4" />
                                    View on GitHub
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Preview Card */}
                        <div className="mx-auto mt-16 max-w-4xl">
                            <Card className="overflow-hidden border-border/50 bg-card/50 shadow-2xl shadow-black/5">
                                <div className="flex items-center gap-2 border-b border-border/50 bg-muted/30 px-4 py-3">
                                    <div className="h-3 w-3 rounded-full bg-border" />
                                    <div className="h-3 w-3 rounded-full bg-border" />
                                    <div className="h-3 w-3 rounded-full bg-border" />
                                    <span className="ml-2 text-xs text-muted-foreground">DocsChat.AI Dashboard</span>
                                </div>
                                <div className="p-6">
                                    <div className="flex gap-4">
                                        {/* Sidebar preview */}
                                        <div className="hidden w-48 shrink-0 space-y-3 rounded-lg border border-border/50 bg-muted/20 p-3 sm:block">
                                            <div className="flex items-center gap-2 text-sm font-medium">
                                                <FileText className="h-4 w-4" />
                                                <span>Documents</span>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="h-8 rounded-md bg-muted/50" />
                                                <div className="h-8 rounded-md bg-muted/50" />
                                                <div className="h-8 rounded-md bg-muted/50" />
                                            </div>
                                        </div>
                                        {/* Chat preview */}
                                        <div className="flex-1 space-y-4">
                                            <div className="flex items-start gap-3">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
                                                    <Bot className="h-4 w-4 text-primary-foreground" />
                                                </div>
                                                <div className="flex-1 rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
                                                    Hello! I've analyzed your 3 uploaded documents. Ask me anything about them.
                                                </div>
                                            </div>
                                            <div className="flex items-start justify-end gap-3">
                                                <div className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
                                                    What are the key points from the quarterly report?
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 rounded-lg border border-border/50 bg-background px-4 py-2">
                                                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm text-muted-foreground">Ask a question...</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="border-t border-border/40 py-20 sm:py-28">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Everything you need to work with documents
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Powerful features designed to help you extract maximum value from your documents.
                            </p>
                        </div>

                        <motion.div
                            className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3"
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                        >
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                >
                                    <Card
                                        className="group h-full border-border/50 bg-card/50 transition-all duration-300 hover:border-border hover:shadow-lg hover:shadow-black/5"
                                    >
                                        <CardHeader>
                                            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                                {feature.icon}
                                            </div>
                                            <CardTitle className="text-lg">{feature.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <CardDescription className="text-muted-foreground">
                                                {feature.description}
                                            </CardDescription>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* How it Works Section */}
                <section className="border-t border-border/40 bg-muted/30 py-20 sm:py-28">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                How it works
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Get started in minutes with our simple three-step process.
                            </p>
                        </div>

                        <div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-3">
                            {steps.map((step, index) => (
                                <div key={index} className="relative text-center">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-border bg-background">
                                        <span className="text-2xl font-bold text-muted-foreground">{step.number}</span>
                                    </div>
                                    <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                                    <p className="text-sm text-muted-foreground">{step.description}</p>
                                    {index < steps.length - 1 && (
                                        <div className="absolute right-0 top-8 hidden h-px w-full translate-x-1/2 bg-border sm:block" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="border-t border-border/40 py-20 sm:py-28">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Ready to get started?
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Join thousands of users who are already using DocsChat.AI to work smarter with their documents.
                            </p>
                            <div className="mt-10">
                                <Link to="/register">
                                    <Button size="lg" className="gap-2 px-8">
                                        Create Free Account
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-border/40 py-10">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                    <FileText className="h-4 w-4 text-primary-foreground" />
                                </div>
                                <span className="font-semibold">DocsChat.AI</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                © {new Date().getFullYear()} DocsChat.AI. All rights reserved.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
};

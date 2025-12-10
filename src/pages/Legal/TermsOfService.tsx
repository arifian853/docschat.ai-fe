import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText } from 'lucide-react';

export const TermsOfService = () => {
    return (
        <>
            <Helmet>
                <title>Terms of Service | DocsChat.AI</title>
            </Helmet>

            <div className="min-h-screen bg-background">
                {/* Header */}
                <header className="border-b border-border/50">
                    <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/">
                                    <Button variant="ghost" size="icon">
                                        <ArrowLeft className="h-5 w-5" />
                                    </Button>
                                </Link>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                        <FileText className="h-4 w-4 text-primary-foreground" />
                                    </div>
                                    <span className="font-semibold">DocsChat.AI</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <motion.div
                    className="container mx-auto px-4 py-12 sm:px-6 lg:px-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="mx-auto max-w-3xl">
                        <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
                        <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

                        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
                            <section>
                                <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold mb-3">3. User Obligations</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold mb-3">4. Intellectual Property</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold mb-3">5. Limitation of Liability</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold mb-3">6. Termination</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-semibold mb-3">7. Contact Information</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    If you have any questions about these Terms of Service, please contact us at support@docschat.ai
                                </p>
                            </section>
                        </div>

                        <div className="mt-12 pt-8 border-t border-border">
                            <Link to="/">
                                <Button variant="outline" className="gap-2">
                                    <ArrowLeft className="h-4 w-4" />
                                    Back to Home
                                </Button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
};

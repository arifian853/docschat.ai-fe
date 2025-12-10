import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText, Mail, Lock, Eye, EyeOff, ArrowRight, Github } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { login, clearError } from '@/store/authSlice';

export const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { isLoading, error } = useAppSelector((state) => state.auth);

    const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';

    useEffect(() => {
        // Clear any previous errors when component mounts
        dispatch(clearError());
    }, [dispatch]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await dispatch(login({ email, password }));
        if (login.fulfilled.match(result)) {
            navigate(from, { replace: true });
        }
    };

    return (
        <>
            <Helmet>
                <title>Sign In | DocsChat.AI</title>
            </Helmet>

            <div className="flex min-h-screen">
                {/* Left Panel */}
                <div className="relative hidden w-1/2 overflow-hidden bg-muted/30 lg:block">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:24px_24px]" />
                    <div className="relative flex h-full flex-col justify-between p-12">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                <FileText className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <span className="text-xl font-semibold">DocsChat.AI</span>
                        </Link>
                        <div className="max-w-md">
                            <blockquote className="space-y-4">
                                <p className="text-2xl font-medium leading-relaxed">
                                    "This tool has completely transformed how I work with documents.
                                    The AI understands context like no other."
                                </p>
                                <footer className="text-muted-foreground">
                                    <cite className="not-italic font-medium">Sarah Chen</cite>
                                    <span className="mx-2">·</span>
                                    <span>Research Analyst</span>
                                </footer>
                            </blockquote>
                        </div>
                        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-br from-muted to-transparent opacity-50" />
                    </div>
                </div>

                {/* Right Panel */}
                <div className="flex w-full items-center justify-center px-4 lg:w-1/2">
                    <motion.div
                        className="w-full max-w-md"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                    >
                        <div className="mb-8 flex justify-center lg:hidden">
                            <Link to="/" className="flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                    <FileText className="h-5 w-5 text-primary-foreground" />
                                </div>
                                <span className="text-xl font-semibold">DocsChat.AI</span>
                            </Link>
                        </div>

                        <Card className="border-0 shadow-none lg:border lg:shadow-sm">
                            <CardHeader className="space-y-1 text-center">
                                <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                                <CardDescription>Enter your credentials to access your account</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {error && (
                                    <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-3">
                                        <Button variant="outline" type="button" className="gap-2" disabled>
                                            <FcGoogle className="h-4 w-4" />Google
                                        </Button>
                                        <Button variant="outline" type="button" className="gap-2" disabled>
                                            <Github className="h-4 w-4" />GitHub
                                        </Button>
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t" />
                                        </div>
                                        <div className="relative flex justify-center text-xs uppercase">
                                            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="name@example.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="pl-10"
                                                required
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password">Password</Label>
                                            <Link to="/forgot-password" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                                Forgot password?
                                            </Link>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="pl-10 pr-10"
                                                required
                                                disabled={isLoading}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                            >
                                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="remember" checked={rememberMe} onCheckedChange={(c) => setRememberMe(c === true)} />
                                        <Label htmlFor="remember" className="text-sm font-normal text-muted-foreground cursor-pointer">
                                            Remember me for 30 days
                                        </Label>
                                    </div>

                                    <Button type="submit" className="w-full gap-2" disabled={isLoading}>
                                        {isLoading ? (
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                                        ) : (
                                            <>Sign In<ArrowRight className="h-4 w-4" /></>
                                        )}
                                    </Button>
                                </form>

                                <p className="mt-6 text-center text-sm text-muted-foreground">
                                    Don't have an account?{' '}
                                    <Link to="/register" className="font-medium text-foreground hover:underline">Sign up</Link>
                                </p>
                            </CardContent>
                        </Card>

                        <p className="mt-8 text-center text-xs text-muted-foreground">
                            By signing in, you agree to our{' '}
                            <Link to="/terms" className="hover:underline">Terms of Service</Link>
                            {' '}and{' '}
                            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
                        </p>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

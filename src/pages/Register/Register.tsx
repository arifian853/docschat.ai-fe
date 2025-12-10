import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText, Mail, Lock, Eye, EyeOff, ArrowRight, Github, User, Check, X } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { register, clearError } from '@/store/authSlice';

export const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isLoading, error } = useAppSelector((state) => state.auth);

    const passwordRequirements = [
        { label: 'At least 8 characters', met: password.length >= 8 },
        { label: 'Contains uppercase', met: /[A-Z]/.test(password) },
        { label: 'Contains number', met: /\d/.test(password) },
        { label: 'Contains special char', met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
    ];

    const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;

    useEffect(() => {
        dispatch(clearError());
    }, [dispatch]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreeToTerms || !passwordsMatch) return;

        const result = await dispatch(register({ name, email, password }));
        if (register.fulfilled.match(result)) {
            navigate('/dashboard', { replace: true });
        }
    };

    return (
        <>
            <Helmet>
                <title>Create Account | DocsChat.AI</title>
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
                        <div className="max-w-md space-y-8">
                            <h2 className="text-3xl font-bold">Start your journey with intelligent document analysis</h2>
                            <div className="space-y-4">
                                {['Upload unlimited documents', 'AI-powered semantic search', 'Chat with your knowledge base', 'Secure and private processing'].map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                                            <Check className="h-3.5 w-3.5" />
                                        </div>
                                        <span className="text-muted-foreground">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-br from-muted to-transparent opacity-50" />
                    </div>
                </div>

                {/* Right Panel */}
                <div className="flex w-full items-center justify-center px-4 py-8 lg:w-1/2">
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
                            <CardHeader className="text-center">
                                <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
                                <CardDescription>Enter your details to get started</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {error && (
                                    <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-3">
                                        <Button variant="outline" type="button" className="gap-2" disabled><FcGoogle className="h-4 w-4" />Google</Button>
                                        <Button variant="outline" type="button" className="gap-2" disabled><Github className="h-4 w-4" />GitHub</Button>
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                                        <div className="relative flex justify-center text-xs uppercase">
                                            <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="pl-10" required disabled={isLoading} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input id="email" type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" required disabled={isLoading} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Create password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10 pr-10" required disabled={isLoading} />
                                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </button>
                                        </div>
                                        {password.length > 0 && (
                                            <div className="mt-2 grid grid-cols-2 gap-1">
                                                {passwordRequirements.map((req, i) => (
                                                    <div key={i} className={`flex items-center gap-1.5 text-xs ${req.met ? 'text-green-600' : 'text-muted-foreground'}`}>
                                                        {req.met ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                                                        <span>{req.label}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={`pl-10 pr-10 ${confirmPassword.length > 0 ? (passwordsMatch ? 'border-green-500' : 'border-red-500') : ''}`} required disabled={isLoading} />
                                            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </button>
                                        </div>
                                        {confirmPassword.length > 0 && !passwordsMatch && <p className="text-xs text-red-500">Passwords do not match</p>}
                                    </div>

                                    <div className="flex items-start space-x-2">
                                        <Checkbox id="terms" checked={agreeToTerms} onCheckedChange={(c) => setAgreeToTerms(c === true)} className="mt-0.5" disabled={isLoading} />
                                        <Label htmlFor="terms" className="text-sm font-normal text-muted-foreground cursor-pointer">
                                            I agree to the <Link to="/terms" className="text-foreground hover:underline">Terms</Link> and <Link to="/privacy" className="text-foreground hover:underline">Privacy Policy</Link>
                                        </Label>
                                    </div>

                                    <Button type="submit" className="w-full gap-2" disabled={isLoading || !agreeToTerms || !passwordsMatch}>
                                        {isLoading ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" /> : <>Create Account<ArrowRight className="h-4 w-4" /></>}
                                    </Button>
                                </form>

                                <p className="mt-6 text-center text-sm text-muted-foreground">
                                    Already have an account? <Link to="/login" className="font-medium text-foreground hover:underline">Sign in</Link>
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Mail, User, Lock, Save, ArrowLeft, LogOut } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateProfile, changePassword, logout } from '@/store/authSlice';

export const Profile = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user, isLoading, error } = useAppSelector((state) => state.auth);

    const [name, setName] = useState(user?.name || '');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [profileSuccess, setProfileSuccess] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');
    const [passwordError, setPasswordError] = useState('');

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setProfileSuccess('');
        const result = await dispatch(updateProfile({ name }));
        if (updateProfile.fulfilled.match(result)) {
            setProfileSuccess('Profile updated successfully!');
            setTimeout(() => setProfileSuccess(''), 3000);
        }
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordError('');
        setPasswordSuccess('');

        if (newPassword !== confirmPassword) {
            setPasswordError('New passwords do not match');
            return;
        }

        if (newPassword.length < 8) {
            setPasswordError('Password must be at least 8 characters');
            return;
        }

        const result = await dispatch(changePassword({ currentPassword, newPassword }));
        if (changePassword.fulfilled.match(result)) {
            setPasswordSuccess('Password changed successfully!');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setTimeout(() => setPasswordSuccess(''), 3000);
        } else {
            setPasswordError('Failed to change password. Check your current password.');
        }
    };

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/');
    };

    return (
        <>
            <Helmet>
                <title>Profile | DocsChat.AI</title>
            </Helmet>

            <div className="min-h-screen bg-background">
                {/* Header */}
                <header className="border-b border-border/50">
                    <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/dashboard">
                                    <Button variant="ghost" size="icon">
                                        <ArrowLeft className="h-5 w-5" />
                                    </Button>
                                </Link>
                                <h1 className="text-xl font-semibold">Profile Settings</h1>
                            </div>
                            <Button variant="outline" className="gap-2" onClick={handleLogout}>
                                <LogOut className="h-4 w-4" />
                                Sign Out
                            </Button>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto max-w-2xl space-y-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                    >
                        {error && (
                            <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                        {/* Profile Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Profile Information</CardTitle>
                                <CardDescription>Update your profile details</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleProfileUpdate} className="space-y-6">
                                    {profileSuccess && (
                                        <div className="rounded-lg bg-green-500/10 p-3 text-sm text-green-600">
                                            {profileSuccess}
                                        </div>
                                    )}

                                    {/* Avatar */}
                                    <div className="flex items-center gap-4">
                                        <Avatar className="h-20 w-20">
                                            <AvatarImage src={user?.avatar} />
                                            <AvatarFallback className="text-xl">
                                                {user?.name ? getInitials(user.name) : 'U'}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <Button variant="outline" size="sm" className="gap-2" type="button">
                                                <Camera className="h-4 w-4" />
                                                Change Avatar
                                            </Button>
                                            <p className="text-xs text-muted-foreground mt-1">JPG, PNG. Max 2MB</p>
                                        </div>
                                    </div>

                                    <Separator />

                                    {/* Name */}
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="pl-10"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    {/* Email (Read-only) */}
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                value={user?.email || ''}
                                                className="pl-10 bg-muted"
                                                disabled
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                                    </div>

                                    <Button className="gap-2" disabled={isLoading}>
                                        {isLoading ? (
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                                        ) : (
                                            <>
                                                <Save className="h-4 w-4" />
                                                Save Changes
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Password Section */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Change Password</CardTitle>
                                <CardDescription>Update your password to keep your account secure</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handlePasswordChange} className="space-y-4">
                                    {passwordSuccess && (
                                        <div className="rounded-lg bg-green-500/10 p-3 text-sm text-green-600">
                                            {passwordSuccess}
                                        </div>
                                    )}
                                    {passwordError && (
                                        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                            {passwordError}
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <Label htmlFor="currentPassword">Current Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="currentPassword"
                                                type="password"
                                                placeholder="Enter current password"
                                                value={currentPassword}
                                                onChange={(e) => setCurrentPassword(e.target.value)}
                                                className="pl-10"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="newPassword">New Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="newPassword"
                                                type="password"
                                                placeholder="Enter new password"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                className="pl-10"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                id="confirmPassword"
                                                type="password"
                                                placeholder="Confirm new password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                className="pl-10"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    <Button variant="outline" className="gap-2" disabled={isLoading}>
                                        <Lock className="h-4 w-4" />
                                        Update Password
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Danger Zone */}
                        <Card className="border-destructive/50">
                            <CardHeader>
                                <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
                                <CardDescription>Irreversible and destructive actions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button variant="destructive">Delete Account</Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

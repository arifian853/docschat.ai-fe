import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ThemeToggle } from '@/components/theme-toggle';
import {
    FileText, MessageSquare, Settings, LogOut, Menu, X, Database,
    BarChart3, Key, FolderOpen, Bot, ChevronDown
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/authSlice';

// Import tab components
import { ChatTab } from './components/ChatTab';
import { KnowledgeBaseTab } from './components/KnowledgeBaseTab';
import { UsageTab } from './components/UsageTab';
import { ApiKeysTab } from './components/ApiKeysTab';
import { FileManagementTab } from './components/FileManagementTab';
import { SystemPromptTab } from './components/SystemPromptTab';

type TabType = 'chat' | 'knowledge-base' | 'account' | 'usage' | 'api-keys' | 'files' | 'prompts';

const navItems = [
    { id: 'chat' as TabType, label: 'Chat', icon: MessageSquare },
    { id: 'knowledge-base' as TabType, label: 'Knowledge Base', icon: Database },
    { id: 'files' as TabType, label: 'File Management', icon: FolderOpen },
    { id: 'prompts' as TabType, label: 'System Prompt', icon: Bot },
    { id: 'api-keys' as TabType, label: 'API Keys', icon: Key },
    { id: 'usage' as TabType, label: 'Usage', icon: BarChart3 },
];

export const Dashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<TabType>('chat');

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);

    const getInitials = (name: string) => {
        return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/');
    };

    const currentNavItem = navItems.find(item => item.id === activeTab);

    const NavItem = ({ item, onClick }: { item: typeof navItems[0]; onClick?: () => void }) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
            <button
                onClick={() => { setActiveTab(item.id); onClick?.(); }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
            >
                <Icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && <span className="flex-1 text-left truncate">{item.label}</span>}
            </button>
        );
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'chat':
                return <ChatTab />;
            case 'knowledge-base':
                return <KnowledgeBaseTab />;
            case 'usage':
                return <UsageTab />;
            case 'api-keys':
                return <ApiKeysTab />;
            case 'files':
                return <FileManagementTab />;
            case 'prompts':
                return <SystemPromptTab />;
            default:
                return <ChatTab />;
        }
    };

    return (
        <>
            <Helmet>
                <title>Dashboard | DocsChat.AI</title>
            </Helmet>

            <div className="flex h-screen bg-background">
                {/* Desktop Sidebar */}
                <aside className={`hidden border-r border-border/50 bg-card/50 transition-all duration-300 lg:flex lg:flex-col ${sidebarOpen ? 'w-64' : 'w-[72px]'}`}>
                    {/* Logo */}
                    <div className={`flex h-16 items-center border-b border-border/50 ${sidebarOpen ? 'justify-between px-4' : 'justify-center'}`}>
                        {sidebarOpen && (
                            <Link to="/" className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                    <FileText className="h-4 w-4 text-primary-foreground" />
                                </div>
                                <span className="font-semibold">DocsChat.AI</span>
                            </Link>
                        )}
                        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="h-8 w-8">
                            <Menu className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Navigation */}
                    <ScrollArea className="flex-1 p-3">
                        <nav className="space-y-1">
                            {navItems.map((item) => (
                                <NavItem key={item.id} item={item} />
                            ))}
                        </nav>
                    </ScrollArea>

                    {/* User Section */}
                    <div className="border-t border-border/50 p-3">
                        {sidebarOpen ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>{user?.name ? getInitials(user.name) : 'U'}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 text-left">
                                            <p className="font-medium text-sm">{user?.name || 'User'}</p>
                                            <p className="text-xs text-muted-foreground">{user?.email || ''}</p>
                                        </div>
                                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuItem asChild>
                                        <Link to="/profile">
                                            <Settings className="h-4 w-4 mr-2" />
                                            Account Settings
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-destructive" onClick={handleLogout}>
                                        <LogOut className="h-4 w-4 mr-2" />
                                        Sign Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button variant="ghost" size="icon" className="w-full">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback>{user?.name ? getInitials(user.name) : 'U'}</AvatarFallback>
                                </Avatar>
                            </Button>
                        )}
                    </div>
                </aside>

                {/* Mobile Sidebar Overlay */}
                {mobileSidebarOpen && (
                    <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
                )}

                {/* Mobile Sidebar */}
                <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-border/50 bg-card transition-transform lg:hidden ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="flex h-16 items-center justify-between border-b border-border/50 px-4">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                <FileText className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <span className="font-semibold">DocsChat.AI</span>
                        </Link>
                        <Button variant="ghost" size="icon" onClick={() => setMobileSidebarOpen(false)}>
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                    <ScrollArea className="flex-1 p-3">
                        <nav className="space-y-1">
                            {navItems.map((item) => (
                                <NavItem key={item.id} item={item} onClick={() => setMobileSidebarOpen(false)} />
                            ))}
                        </nav>
                    </ScrollArea>
                </aside>

                {/* Main Content */}
                <main className="flex flex-1 flex-col overflow-hidden">
                    {/* Top Bar */}
                    <header className="flex h-16 items-center justify-between border-b border-border/50 px-4 lg:px-6">
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileSidebarOpen(true)}>
                                <Menu className="h-5 w-5" />
                            </Button>
                            <div className="flex items-center gap-2">
                                {currentNavItem && <currentNavItem.icon className="h-5 w-5 text-muted-foreground" />}
                                <h1 className="text-lg font-semibold">{currentNavItem?.label || 'Dashboard'}</h1>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <ThemeToggle />
                            <Avatar className="h-8 w-8 lg:hidden">
                                <AvatarFallback>{user?.name ? getInitials(user.name) : 'U'}</AvatarFallback>
                            </Avatar>
                        </div>
                    </header>

                    {/* Tab Content */}
                    <div className={`flex-1 overflow-y-auto ${activeTab === 'chat' ? '' : 'p-4 lg:p-6'}`}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                className="h-full"
                            >
                                {renderTabContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </>
    );
};

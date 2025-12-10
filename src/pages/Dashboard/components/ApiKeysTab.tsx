import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Key, Plus, MoreHorizontal, Trash2, Eye, EyeOff, AlertCircle, X } from 'lucide-react';

// Provider configuration with icons and colors
const providers = [
    { id: 'google', name: 'Google Gemini', color: 'bg-blue-500', placeholder: 'AIza...' },
    { id: 'groq', name: 'Groq', color: 'bg-orange-500', placeholder: 'gsk_...' },
    { id: 'openrouter', name: 'OpenRouter', color: 'bg-purple-500', placeholder: 'sk-or-...' },
    { id: 'openai', name: 'OpenAI', color: 'bg-green-500', placeholder: 'sk-...' },
];

// Dummy data - will be replaced with API integration
const dummyApiKeys = [
    { id: '1', provider: 'google', providerName: 'Google Gemini', name: 'Main Gemini Key', maskedKey: 'AIza...x4Bc', isActive: true, createdAt: '2024-12-01' },
    { id: '2', provider: 'groq', providerName: 'Groq', name: 'Groq Production', maskedKey: 'gsk_...7kLm', isActive: true, createdAt: '2024-11-28' },
    { id: '3', provider: 'openai', providerName: 'OpenAI', name: 'GPT-4 Access', maskedKey: 'sk-...9pQr', isActive: false, createdAt: '2024-11-15' },
];

interface ApiKeyItem {
    id: string;
    provider: string;
    providerName: string;
    name: string;
    maskedKey: string;
    isActive: boolean;
    createdAt: string;
}

export const ApiKeysTab = () => {
    const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(dummyApiKeys);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showKey, setShowKey] = useState<string | null>(null);

    // Form state
    const [selectedProvider, setSelectedProvider] = useState('');
    const [keyName, setKeyName] = useState('');
    const [apiKeyValue, setApiKeyValue] = useState('');
    const [formError, setFormError] = useState('');

    const getProviderConfig = (providerId: string) => {
        return providers.find(p => p.id === providerId) || providers[0];
    };

    const toggleKeyStatus = (id: string) => {
        setApiKeys(keys => keys.map(key =>
            key.id === id ? { ...key, isActive: !key.isActive } : key
        ));
    };

    const deleteKey = (id: string) => {
        setApiKeys(keys => keys.filter(key => key.id !== id));
    };

    const handleAddKey = (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');

        if (!selectedProvider) {
            setFormError('Please select a provider');
            return;
        }
        if (!apiKeyValue.trim()) {
            setFormError('Please enter your API key');
            return;
        }
        if (apiKeyValue.trim().length < 10) {
            setFormError('API key seems too short');
            return;
        }

        const provider = getProviderConfig(selectedProvider);
        const newKey: ApiKeyItem = {
            id: Date.now().toString(),
            provider: selectedProvider,
            providerName: provider.name,
            name: keyName || `${provider.name} Key`,
            maskedKey: apiKeyValue.substring(0, 4) + '...' + apiKeyValue.substring(apiKeyValue.length - 4),
            isActive: true,
            createdAt: new Date().toISOString().split('T')[0],
        };

        setApiKeys([newKey, ...apiKeys]);
        setShowAddForm(false);
        setSelectedProvider('');
        setKeyName('');
        setApiKeyValue('');
    };

    const cancelAdd = () => {
        setShowAddForm(false);
        setSelectedProvider('');
        setKeyName('');
        setApiKeyValue('');
        setFormError('');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">API Keys</h2>
                    <p className="text-sm text-muted-foreground">
                        Add your API keys from AI providers to use different models
                    </p>
                </div>
                <Button className="gap-2" onClick={() => setShowAddForm(true)} disabled={showAddForm}>
                    <Plus className="h-4 w-4" />
                    Add API Key
                </Button>
            </div>

            {/* Provider Info Cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {providers.map((provider) => {
                    const keyCount = apiKeys.filter(k => k.provider === provider.id && k.isActive).length;
                    return (
                        <Card key={provider.id} className="border-border/50">
                            <CardContent className="flex items-center gap-3 p-4">
                                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${provider.color}`}>
                                    <Key className="h-5 w-5 text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium">{provider.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {keyCount > 0 ? `${keyCount} active key${keyCount > 1 ? 's' : ''}` : 'No keys'}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Add Key Form */}
            <AnimatePresence>
                {showAddForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-lg">Add External API Key</CardTitle>
                                        <CardDescription>Enter your API key from the provider</CardDescription>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={cancelAdd}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleAddKey} className="space-y-4">
                                    {formError && (
                                        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                            <AlertCircle className="h-4 w-4" />
                                            {formError}
                                        </div>
                                    )}

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>Provider *</Label>
                                            <Select value={selectedProvider} onValueChange={setSelectedProvider}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select provider..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {providers.map((provider) => (
                                                        <SelectItem key={provider.id} value={provider.id}>
                                                            <div className="flex items-center gap-2">
                                                                <div className={`h-3 w-3 rounded-full ${provider.color}`} />
                                                                {provider.name}
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="keyName">Key Name (optional)</Label>
                                            <Input
                                                id="keyName"
                                                placeholder="e.g., Production Key"
                                                value={keyName}
                                                onChange={(e) => setKeyName(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="apiKey">API Key *</Label>
                                        <Input
                                            id="apiKey"
                                            type="password"
                                            placeholder={selectedProvider ? getProviderConfig(selectedProvider).placeholder : 'Enter your API key...'}
                                            value={apiKeyValue}
                                            onChange={(e) => setApiKeyValue(e.target.value)}
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Your API key will be encrypted and stored securely
                                        </p>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button type="submit">Add Key</Button>
                                        <Button type="button" variant="outline" onClick={cancelAdd}>Cancel</Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* API Keys List */}
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Your API Keys</h3>

                {apiKeys.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                            <Key className="h-10 w-10 text-muted-foreground/50 mb-3" />
                            <p className="text-sm font-medium">No API keys added yet</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Add your first API key to start using AI models
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-3">
                        {apiKeys.map((apiKey, index) => {
                            const provider = getProviderConfig(apiKey.provider);
                            return (
                                <motion.div
                                    key={apiKey.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Card className={!apiKey.isActive ? 'opacity-60' : ''}>
                                        <CardContent className="flex items-center justify-between p-4">
                                            <div className="flex items-center gap-4">
                                                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${provider.color}`}>
                                                    <Key className="h-5 w-5 text-white" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-medium">{apiKey.name}</h3>
                                                        <Badge variant="outline" className="text-xs">
                                                            {apiKey.providerName}
                                                        </Badge>
                                                        {!apiKey.isActive && (
                                                            <Badge variant="secondary" className="text-xs">
                                                                Inactive
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <code className="text-sm text-muted-foreground font-mono">
                                                            {showKey === apiKey.id ? 'sk-xxxxxxxxxxxxxx' : apiKey.maskedKey}
                                                        </code>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-6 w-6"
                                                            onClick={() => setShowKey(showKey === apiKey.id ? null : apiKey.id)}
                                                        >
                                                            {showKey === apiKey.id ?
                                                                <EyeOff className="h-3 w-3" /> :
                                                                <Eye className="h-3 w-3" />
                                                            }
                                                        </Button>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground mt-1">
                                                        Added: {apiKey.createdAt}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Switch
                                                    checked={apiKey.isActive}
                                                    onCheckedChange={() => toggleKeyStatus(apiKey.id)}
                                                />
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem
                                                            className="text-destructive"
                                                            onClick={() => deleteKey(apiKey.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4 mr-2" />
                                                            Delete Key
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Info */}
            <Card className="bg-muted/30 border-border/50">
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <p className="text-sm font-medium">How API Keys Work</p>
                            <p className="text-xs text-muted-foreground">
                                API keys are used to access AI models from different providers. Each provider offers different models:
                            </p>
                            <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                                <li>• <strong>Google Gemini:</strong> Gemini 2.0 Flash, Gemini 1.5 Pro, etc.</li>
                                <li>• <strong>Groq:</strong> Llama 3.1, Mixtral (ultra-fast inference)</li>
                                <li>• <strong>OpenRouter:</strong> Access to 100+ models from various providers</li>
                                <li>• <strong>OpenAI:</strong> GPT-4o, GPT-4 Turbo, o1, etc.</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

import api from './api';

export interface ApiKey {
    _id: string;
    id?: string;
    provider: string;
    name: string;
    maskedKey?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreateApiKeyData {
    provider: string;
    name: string;
    apiKey: string;  // Backend expects 'apiKey' not 'key'
}

export interface UpdateApiKeyData {
    name?: string;
    apiKey?: string;  // Backend expects 'apiKey' not 'key'
}

// Get all API keys for the current user
export const getApiKeys = async (): Promise<ApiKey[]> => {
    const response = await api.get('/api-keys');
    return response.data.data || response.data;
};

// Create a new API key
export const createApiKey = async (data: CreateApiKeyData): Promise<ApiKey> => {
    const response = await api.post('/api-keys', data);
    return response.data.data || response.data;
};

// Update an API key
export const updateApiKey = async (id: string, data: UpdateApiKeyData): Promise<ApiKey> => {
    const response = await api.put(`/api-keys/${id}`, data);
    return response.data.data || response.data;
};

// Delete an API key
export const deleteApiKey = async (id: string): Promise<void> => {
    await api.delete(`/api-keys/${id}`);
};

// Toggle API key active status
export const toggleApiKey = async (id: string): Promise<ApiKey> => {
    const response = await api.put(`/api-keys/${id}/toggle`);
    return response.data.data || response.data;
};

// Get API key by provider
export const getKeyByProvider = async (provider: string): Promise<ApiKey | null> => {
    try {
        const response = await api.get(`/api-keys/provider/${provider}`);
        return response.data.data || response.data;
    } catch {
        return null;
    }
};

export default {
    getApiKeys,
    createApiKey,
    updateApiKey,
    deleteApiKey,
    toggleApiKey,
    getKeyByProvider,
};

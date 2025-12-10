import api from './api';

export interface SystemPrompt {
    _id: string;
    name: string;
    prompt: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreatePromptData {
    name: string;
    prompt: string;
}

export interface UpdatePromptData {
    name?: string;
    prompt?: string;
}

// Get all prompts for the current user
export const getPrompts = async (): Promise<SystemPrompt[]> => {
    const response = await api.get('/prompts');
    return response.data.data || response.data;
};

// Create a new prompt
export const createPrompt = async (data: CreatePromptData): Promise<SystemPrompt> => {
    const response = await api.post('/prompts', data);
    return response.data.data || response.data;
};

// Update a prompt
export const updatePrompt = async (id: string, data: UpdatePromptData): Promise<SystemPrompt> => {
    const response = await api.put(`/prompts/${id}`, data);
    return response.data.data || response.data;
};

// Delete a prompt
export const deletePrompt = async (id: string): Promise<void> => {
    await api.delete(`/prompts/${id}`);
};

// Activate a prompt (deactivates others)
export const activatePrompt = async (id: string): Promise<SystemPrompt> => {
    const response = await api.put(`/prompts/${id}/activate`);
    return response.data.data || response.data;
};

export default {
    getPrompts,
    createPrompt,
    updatePrompt,
    deletePrompt,
    activatePrompt,
};

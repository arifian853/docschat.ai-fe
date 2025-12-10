import api from './api';

export interface FileRecord {
    _id: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    knowledgeBaseId: string;
    documentId?: string;
    cloudinaryUrl?: string;
    status: 'uploaded' | 'processing' | 'processed' | 'failed';
    createdAt: string;
    updatedAt: string;
}

export interface FileStats {
    totalFiles: number;
    totalSize: number;
    byStatus: {
        uploaded: number;
        processing: number;
        processed: number;
        failed: number;
    };
}

// Get all files for the current user
export const getFiles = async (): Promise<FileRecord[]> => {
    const response = await api.get('/files');
    return response.data.data || response.data;
};

// Get a single file
export const getFile = async (id: string): Promise<FileRecord> => {
    const response = await api.get(`/files/${id}`);
    return response.data.data || response.data;
};

// Delete a file
export const deleteFile = async (id: string): Promise<void> => {
    await api.delete(`/files/${id}`);
};

// Get file stats
export const getFileStats = async (): Promise<FileStats> => {
    const response = await api.get('/files/stats');
    return response.data.data || response.data;
};

export default {
    getFiles,
    getFile,
    deleteFile,
    getFileStats,
};

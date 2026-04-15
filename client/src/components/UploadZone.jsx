import { useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useDataStore } from '../store/useDataStore';

export default function UploadZone() {
    const fileInputRef = useRef(null);
    const { isUploading, setUploading, setData } = useDataStore();

    const processFile = async (file) => {
        if (!file || file.type !== 'text/csv') return;
        
        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const response = await axios.post(`${apiUrl}/api/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setData(response.data.data, response.data.filename);
        } catch (error) {
            setUploading(false);
        }
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        processFile(e.dataTransfer.files[0]);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto mt-10">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 leading-tight">
                Turn Messy CSV Files Into <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zoho-primary via-zoho-accent to-zoho-secondary">
                    Interactive Dashboards✨
                </span>
            </h1>
            <p className="text-zoho-muted text-center mb-10 max-w-2xl">
                Stop spending hours reformatting data. Upload your CSV, get an AI-generated dashboard instantly, and actually understand what your data is telling you.
            </p>

            <motion.div 
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => !isUploading && fileInputRef.current?.click()}
                whileHover={{ scale: 1.01 }}
                className="w-full h-64 rounded-2xl border-2 border-dashed border-zoho-primary/40 bg-[#161a25]/60 backdrop-blur-xl flex flex-col items-center justify-center cursor-pointer shadow-[0_0_40px_-10px_rgba(168,85,247,0.15)] hover:border-zoho-primary hover:bg-[#161a25]/80 transition-all"
            >
                <input type="file" accept=".csv" ref={fileInputRef} onChange={(e) => processFile(e.target.files[0])} className="hidden" />
                
                {isUploading ? (
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-10 h-10 border-4 border-zoho-border border-t-zoho-secondary rounded-full animate-spin"></div>
                        <p className="text-zoho-text font-medium">Generating Dashboard...</p>
                    </div>
                ) : (
                    <div className="text-center">
                        <p className="text-xl text-zoho-text font-medium mb-2">
                            <span className="text-zoho-secondary">Choose File</span> or drag and drop
                        </p>
                        <p className="text-sm text-zoho-muted">CSV file size limit: 20 MB</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
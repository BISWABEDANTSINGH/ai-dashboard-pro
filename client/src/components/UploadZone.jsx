import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileSpreadsheet, Sparkles } from 'lucide-react';
import axios from 'axios';
import { useDataStore } from '../store/useDataStore';

export default function UploadZone() {
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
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

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        processFile(e.dataTransfer.files[0]);
    }, []);

    return (
        <div className="relative flex flex-col items-center justify-center w-full max-w-3xl mx-auto mt-10 z-10">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-zoho-primary/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-zoho-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-center"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 leading-tight">
                    Turn Messy CSV Files Into <br />
                    <span className="relative inline-block">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zoho-primary via-zoho-accent to-zoho-secondary">
                            Interactive Dashboards
                        </span>
                        <motion.span 
                            animate={{ rotate: [0, 15, -15, 0] }} 
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-8 -top-1"
                        >
                            ✨
                        </motion.span>
                    </span>
                </h1>
                <p className="text-zoho-muted text-center mb-10 max-w-2xl mx-auto text-lg">
                    Stop spending hours reformatting data. Upload your CSV, get an AI-generated dashboard instantly, and actually understand what your data is telling you.
                </p>
            </motion.div>

            <motion.div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !isUploading && fileInputRef.current?.click()}
                whileHover={!isUploading ? { scale: 1.02 } : {}}
                whileTap={!isUploading ? { scale: 0.98 } : {}}
                className={`relative overflow-hidden w-full h-72 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-2xl
                    ${isDragging 
                        ? 'border-zoho-secondary bg-[#161a25]/90 shadow-[0_0_50px_-10px_rgba(59,130,246,0.4)]' 
                        : 'border-zoho-primary/40 bg-[#161a25]/50 hover:border-zoho-primary shadow-[0_0_40px_-10px_rgba(168,85,247,0.15)] hover:bg-[#161a25]/80'
                    }
                `}
            >
                <input type="file" accept=".csv" ref={fileInputRef} onChange={(e) => processFile(e.target.files[0])} className="hidden" />
                
                <AnimatePresence mode="wait">
                    {isUploading ? (
                        <motion.div 
                            key="uploading"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center gap-5 w-full h-full justify-center relative"
                        >
                            {/* Live Action Scanning Laser */}
                            <motion.div 
                                animate={{ top: ['0%', '100%', '0%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 w-full h-[2px] bg-zoho-secondary shadow-[0_0_20px_4px_rgba(59,130,246,0.6)] z-20"
                            />
                            
                            <div className="relative">
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="w-16 h-16 border-4 border-zoho-border border-t-zoho-secondary border-r-zoho-primary rounded-full"
                                />
                                <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-zoho-text" size={20} />
                            </div>
                            
                            <div className="text-center z-10">
                                <p className="text-zoho-text font-bold text-lg tracking-wide mb-1">Processing Dataset...</p>
                                <p className="text-zoho-primary text-sm animate-pulse">Running AI pattern recognition</p>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center text-center p-6"
                        >
                            <motion.div 
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className={`p-5 rounded-2xl mb-6 transition-colors duration-300 ${isDragging ? 'bg-zoho-secondary/20' : 'bg-zoho-primary/10'}`}
                            >
                                {isDragging ? (
                                    <FileSpreadsheet size={48} className="text-zoho-secondary drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                                ) : (
                                    <UploadCloud size={48} className="text-zoho-primary drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                                )}
                            </motion.div>

                            <p className="text-2xl font-semibold text-zoho-text mb-2">
                                {isDragging ? (
                                    <span className="text-zoho-secondary">Drop data to begin</span>
                                ) : (
                                    <>
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zoho-primary to-zoho-secondary hover:text-zoho-secondary transition-colors">Browse files</span> or drag & drop
                                    </>
                                )}
                            </p>
                            <p className="text-zoho-muted font-medium">Supports .CSV up to 20 MB</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
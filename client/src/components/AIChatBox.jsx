import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, ChevronDown, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useDataStore } from '../store/useDataStore';

export default function AIChatBox() {
    const [query, setQuery] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isOpen, setIsOpen] = useState(false); // Controls minimized/maximized state
    const { csvData, chatHistory, addChatMessage, applyAiResponse } = useDataStore();
    const chatEndRef = useRef(null);

    // Auto-scroll to bottom when chat updates or opens
    useEffect(() => {
        if (isOpen) {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatHistory, isProcessing, isOpen]);

    const handleQuery = async (e) => {
        e.preventDefault();
        if (!query.trim() || !csvData) return;

        const userMsg = { role: 'user', text: query };
        addChatMessage(userMsg);
        setQuery('');
        setIsProcessing(true);

        try {
            const columns = Object.keys(csvData[0]);
            const sampleData = csvData[0];
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            
            const response = await axios.post(`${apiUrl}/api/ai/query`, { query: userMsg.text, columns, sampleData });
            
            addChatMessage({ role: 'ai', text: response.data.insight });
            applyAiResponse(response.data);
        } catch (error) {
            addChatMessage({ role: 'ai', text: "Data processing error. Please try rewording your query." });
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="w-[400px] h-[500px] bg-[#0a0d16]/95 backdrop-blur-3xl border border-zoho-border rounded-2xl shadow-[0_0_50px_-15px_rgba(168,85,247,0.3)] flex flex-col mb-4 overflow-hidden origin-bottom-right"
                    >
                        {/* Header with Minimize Button */}
                        <div className="p-4 border-b border-zoho-border flex items-center justify-between bg-gradient-to-r from-zoho-primary/10 to-transparent">
                            <div className="flex items-center gap-2">
                                <Sparkles size={18} className="text-zoho-primary" />
                                <h3 className="text-zoho-text font-medium text-sm">Ask your Dataset</h3>
                            </div>
                            <button 
                                onClick={() => setIsOpen(false)} 
                                className="text-zoho-muted hover:text-white transition-colors p-1 rounded-md hover:bg-white/5"
                                title="Minimize chat"
                            >
                                <ChevronDown size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {chatHistory.length === 0 && (
                                <div className="text-center text-zoho-muted text-sm mt-10">
                                    Ask questions like "Show me the top 5 products" or "Filter where status is active".
                                </div>
                            )}
                            
                            <AnimatePresence>
                                {chatHistory.map((msg, idx) => (
                                    <motion.div 
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-zoho-border' : 'bg-zoho-primary/20 text-zoho-primary'}`}>
                                            {msg.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                                        </div>
                                        <div className={`p-3 rounded-2xl text-sm max-w-[80%] ${msg.role === 'user' ? 'bg-zoho-border text-zoho-text rounded-tr-none' : 'bg-[#161a25] border border-zoho-border text-zoho-text rounded-tl-none'}`}>
                                            {msg.text}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {isProcessing && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zoho-primary/20 flex items-center justify-center shrink-0">
                                        <Sparkles size={14} className="text-zoho-primary" />
                                    </div>
                                    <div className="p-4 rounded-2xl bg-[#161a25] border border-zoho-border rounded-tl-none flex gap-1">
                                        <div className="w-2 h-2 bg-zoho-muted rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-zoho-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-2 h-2 bg-zoho-muted rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={chatEndRef} />
                        </div>

                        <form onSubmit={handleQuery} className="p-4 border-t border-zoho-border bg-[#161a25] flex items-center gap-2">
                            <input 
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Type your analysis query..."
                                className="flex-1 bg-[#080b14] border border-zoho-border rounded-xl px-4 py-2 text-sm text-zoho-text outline-none focus:border-zoho-primary transition-colors"
                                disabled={isProcessing}
                            />
                            <button type="submit" disabled={isProcessing || !query.trim()} className="w-10 h-10 rounded-xl bg-zoho-primary text-white flex items-center justify-center disabled:opacity-50 hover:bg-zoho-primary/80 transition-colors">
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 rounded-full bg-zoho-primary text-white shadow-[0_0_30px_-5px_rgba(168,85,247,0.5)] flex items-center justify-center hover:bg-zoho-primary/90 transition-colors z-50"
                >
                    <MessageSquare size={24} />
                </motion.button>
            )}
        </div>
    );
}
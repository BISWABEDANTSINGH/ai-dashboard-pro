import { useState } from 'react';
import { Sparkles, Database, Mail, LogOut, LayoutDashboard, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import UploadZone from './components/UploadZone';
import DataVisualizer from './components/DataVisualizer';
import AIChatBox from './components/AIChatBox';
import { useDataStore } from './store/useDataStore';

function App() {
    const { csvData, activeData, fileName, resetData, aiInsight, currentView, isEmailing, setEmailing, emailSuccess, setEmailSuccess } = useDataStore();
    
    // New state to handle sidebar tabs
    const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'raw-data'
    
    const [emailInput, setEmailInput] = useState('');
    const [showEmailModal, setShowEmailModal] = useState(false);

    const displayData = activeData || csvData;

    const handleSendEmail = async (e) => {
        e.preventDefault();
        if (!emailInput.trim()) return;

        setEmailing(true);
        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            await axios.post(`${apiUrl}/api/email`, {
                email: emailInput,
                fileName,
                totalRows: displayData.length,
                insight: aiInsight,
                appUrl: window.location.origin
            });
            setEmailSuccess(true);
            setTimeout(() => {
                setShowEmailModal(false);
                setEmailSuccess(false);
                setEmailInput('');
            }, 3000);
        } catch (error) {
            console.error("Failed to send email");
        } finally {
            setEmailing(false);
        }
    };

    // --- VIEW: UPLOAD SCREEN ---
    if (currentView === 'upload') {
        return (
            <div className="min-h-screen selection:bg-zoho-primary/30 selection:text-zoho-text flex flex-col relative overflow-hidden">
                <nav className="p-6 flex items-center gap-3 z-10">
                    <Sparkles className="text-zoho-primary" size={28} /> 
                    <h1 className="text-2xl font-bold tracking-wide text-zoho-text">
                        AI Insights <span className="text-transparent bg-clip-text bg-gradient-to-r from-zoho-primary to-zoho-secondary">PRO</span>
                    </h1>
                </nav>
                <main className="flex-1 flex items-center justify-center p-8 z-10">
                    <UploadZone />
                </main>
            </div>
        );
    }

    // --- VIEW: FULL SCREEN DASHBOARD ---
    return (
        <div className="h-screen flex bg-zoho-bg text-zoho-text overflow-hidden selection:bg-zoho-primary/30">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0a0d16] border-r border-zoho-border flex-col hidden md:flex z-20 shadow-2xl">
                <div className="p-6 border-b border-zoho-border flex items-center gap-3">
                    <Sparkles className="text-zoho-primary" size={24} /> 
                    <h1 className="text-xl font-bold tracking-wide">
                        Insights <span className="text-zoho-primary">PRO</span>
                    </h1>
                </div>
                <div className="p-4 flex-1">
                    <div className="text-xs uppercase tracking-wider text-zoho-muted font-semibold mb-4 px-3">Main Menu</div>
                    
                    {/* Dashboard Tab Button */}
                    <button 
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors mb-2 ${
                            activeTab === 'dashboard' 
                            ? 'bg-zoho-primary/10 text-zoho-primary' 
                            : 'text-zoho-muted hover:bg-white/5 hover:text-zoho-text'
                        }`}
                    >
                        <LayoutDashboard size={18} /> Dashboard
                    </button>

                    {/* Raw Data Tab Button */}
                    <button 
                        onClick={() => setActiveTab('raw-data')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                            activeTab === 'raw-data' 
                            ? 'bg-zoho-primary/10 text-zoho-primary' 
                            : 'text-zoho-muted hover:bg-white/5 hover:text-zoho-text'
                        }`}
                    >
                        <Database size={18} /> Raw Data
                    </button>
                </div>
                <div className="p-4 border-t border-zoho-border">
                    <button onClick={resetData} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors">
                        <LogOut size={18} /> Exit Dashboard
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                
                {/* Top Navbar */}
                <header className="h-20 bg-[#161a25]/50 backdrop-blur-md border-b border-zoho-border flex items-center justify-between px-8 z-10 shrink-0">
                    <div>
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Database className="text-zoho-secondary" size={20} /> {fileName}
                        </h2>
                        <p className="text-sm text-zoho-primary mt-1 bg-zoho-primary/10 inline-block px-2 py-0.5 rounded-md">
                            {displayData.length} active records
                        </p>
                    </div>
                    
                    <button 
                        onClick={() => setShowEmailModal(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-zoho-secondary to-blue-600 hover:opacity-90 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-blue-500/20"
                    >
                        <Mail size={18} /> Export via Email
                    </button>
                </header>

                {/* Dashboard Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-8 pb-32">
                    
                    {/* Top Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-card-gradient border border-zoho-border rounded-xl p-6 shadow-xl">
                            <h4 className="text-zoho-muted text-sm uppercase tracking-wider mb-2">Total Rows</h4>
                            <p className="text-3xl font-bold text-zoho-text">{displayData.length.toLocaleString()}</p>
                        </div>
                        <div className="bg-card-gradient border border-zoho-border rounded-xl p-6 shadow-xl">
                            <h4 className="text-zoho-muted text-sm uppercase tracking-wider mb-2">Columns</h4>
                            <p className="text-3xl font-bold text-zoho-text">{Object.keys(displayData[0] || {}).length}</p>
                        </div>
                        <div className="bg-gradient-to-br from-zoho-primary/20 to-zoho-card border border-zoho-primary/30 rounded-xl p-6 shadow-[0_0_30px_-10px_rgba(168,85,247,0.2)]">
                            <h4 className="text-zoho-primary text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                                <Sparkles size={16} /> AI Status
                            </h4>
                            <p className="text-xl font-medium text-zoho-text">Ready for queries</p>
                        </div>
                    </div>

                    {/* AI Insight Bar */}
                    <AnimatePresence>
                        {aiInsight && (
                            <motion.div 
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-8 p-5 rounded-xl border border-zoho-primary/40 bg-zoho-primary/10 flex items-start gap-4 shadow-lg backdrop-blur-sm"
                            >
                                <div className="bg-zoho-primary/20 p-2 rounded-lg shrink-0">
                                    <Sparkles className="text-zoho-primary" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-zoho-primary font-bold text-sm mb-1 uppercase tracking-wider">Generated Insight</h4>
                                    <p className="text-zoho-text text-lg leading-relaxed">{aiInsight}</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Conditional Rendering: Charts OR Raw Data */}
                    {activeTab === 'dashboard' ? (
                        <DataVisualizer />
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#161a25]/80 backdrop-blur-md border border-zoho-border rounded-2xl p-6 shadow-xl overflow-hidden mt-2"
                        >
                            <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                                <h3 className="text-xl font-medium text-zoho-text flex items-center gap-2">
                                    <Database className="text-zoho-secondary" size={20} />
                                    Dataset View
                                </h3>
                                <span className="text-sm text-zoho-muted bg-[#080b14] px-4 py-2 rounded-lg border border-zoho-border">
                                    Showing top 100 rows (optimized for performance)
                                </span>
                            </div>
                            
                            <div className="overflow-x-auto max-h-[600px] overflow-y-auto rounded-xl border border-zoho-border">
                                <table className="w-full text-left text-sm text-zoho-muted">
                                    <thead className="text-xs uppercase bg-[#080b14] text-zoho-text sticky top-0 z-10 shadow-md">
                                        <tr>
                                            {Object.keys(displayData[0] || {}).map((key) => (
                                                <th key={key} className="px-6 py-4 font-semibold tracking-wider border-b border-zoho-border whitespace-nowrap">{key}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {displayData.slice(0, 100).map((row, index) => (
                                            <tr key={index} className="border-b border-zoho-border/50 hover:bg-[#1c2235] transition-colors">
                                                {Object.values(row).map((val, i) => (
                                                    <td key={i} className="px-6 py-4 whitespace-nowrap max-w-[250px] truncate" title={val}>{val}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}
                </div>
            </main>

            <AIChatBox />

            {/* Email Modal */}
            <AnimatePresence>
                {showEmailModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-zoho-card border border-zoho-border p-8 rounded-2xl w-full max-w-md shadow-2xl relative"
                        >
                            <button onClick={() => setShowEmailModal(false)} className="absolute top-4 right-4 text-zoho-muted hover:text-white">✕</button>
                            
                            {emailSuccess ? (
                                <div className="flex flex-col items-center text-center py-6">
                                    <CheckCircle2 size={64} className="text-green-500 mb-4" />
                                    <h3 className="text-2xl font-bold text-white mb-2">Sent Successfully!</h3>
                                    <p className="text-zoho-muted">The dashboard insights have been emailed to {emailInput}.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 bg-zoho-secondary/20 rounded-xl">
                                            <Mail className="text-zoho-secondary" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">Email Dashboard</h3>
                                            <p className="text-sm text-zoho-muted">Send these insights to your inbox.</p>
                                        </div>
                                    </div>
                                    <form onSubmit={handleSendEmail} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-zoho-muted mb-1">Email Address</label>
                                            <input 
                                                type="email" 
                                                required
                                                value={emailInput}
                                                onChange={(e) => setEmailInput(e.target.value)}
                                                className="w-full bg-[#080b14] border border-zoho-border rounded-xl px-4 py-3 text-zoho-text outline-none focus:border-zoho-secondary transition-colors"
                                                placeholder="colleague@company.com"
                                            />
                                        </div>
                                        <button 
                                            type="submit" 
                                            disabled={isEmailing || !emailInput}
                                            className="w-full flex items-center justify-center gap-2 bg-zoho-secondary hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                                        >
                                            {isEmailing ? 'Sending...' : <><Send size={18} /> Send Report</>}
                                        </button>
                                    </form>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
}

export default App;
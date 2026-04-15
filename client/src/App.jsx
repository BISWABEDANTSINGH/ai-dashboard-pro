import { Sparkles, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import UploadZone from './components/UploadZone';
import DataVisualizer from './components/DataVisualizer';
import AIChatBox from './components/AIChatBox';
import { useDataStore } from './store/useDataStore';

function App() {
    const { csvData, activeData, fileName, resetData, aiInsight } = useDataStore();

    const displayData = activeData || csvData;

    return (
        <div className="min-h-screen selection:bg-zoho-primary/30 selection:text-zoho-text relative">
            <nav className="border-b border-zoho-border p-5 flex justify-between items-center bg-[#080b14]/70 backdrop-blur-xl sticky top-0 z-40">
                <div className="flex items-center gap-3">
                    <Sparkles className="text-zoho-primary" size={24} /> 
                    <h1 className="text-xl font-semibold tracking-wide text-zoho-text">
                        AI Insights <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-zoho-primary to-zoho-secondary">PRO</span>
                    </h1>
                </div>
                <div className="flex gap-8 text-sm font-medium text-zoho-muted">
                    <button className="hover:text-zoho-text transition-colors duration-300">Overview</button>
                    <button onClick={resetData} className="text-zoho-secondary hover:text-white transition-colors">
                        Upload New Data
                    </button>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto p-8 mt-4 pb-32">
                <AnimatePresence mode="wait">
                    {!csvData ? (
                        <motion.div
                            key="upload"
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <UploadZone />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="dashboard"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="bg-[#161a25]/80 backdrop-blur-md border border-zoho-border rounded-2xl p-6 shadow-2xl">
                                <div className="flex items-center gap-3 mb-6">
                                    <Database className="text-zoho-secondary" />
                                    <h3 className="text-xl text-zoho-text font-medium">{fileName}</h3>
                                    <span className="ml-auto text-sm text-zoho-primary font-medium bg-zoho-primary/10 px-3 py-1 rounded-full">
                                        {displayData.length} rows loaded
                                    </span>
                                </div>
                                <div className="max-h-[300px] overflow-y-auto overflow-x-auto rounded-xl border border-zoho-border shadow-inner">
                                    <table className="w-full text-left text-sm text-zoho-muted">
                                        <thead className="text-xs uppercase bg-[#0a0d16] text-zoho-text sticky top-0 z-10 shadow-md">
                                            <tr>
                                                {Object.keys(displayData[0] || {}).slice(0, 8).map((key) => (
                                                    <th key={key} className="px-6 py-4 font-semibold tracking-wider border-b border-zoho-border">{key}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {displayData.slice(0, 50).map((row, index) => (
                                                <tr key={index} className="border-b border-zoho-border/50 hover:bg-[#1c2235] transition-colors">
                                                    {Object.values(row).slice(0, 8).map((val, i) => (
                                                        <td key={i} className="px-6 py-4 truncate max-w-[150px]">{val}</td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <AnimatePresence>
                                {aiInsight && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, height: 'auto', scale: 1 }}
                                        exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                        className="mt-6 p-5 rounded-xl border border-zoho-primary/30 bg-zoho-primary/10 flex items-start gap-4 shadow-[0_0_30px_-10px_rgba(168,85,247,0.2)] backdrop-blur-sm"
                                    >
                                        <div className="bg-zoho-primary/20 p-2 rounded-lg shrink-0 mt-0.5">
                                            <Sparkles className="text-zoho-primary" size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-zoho-primary font-medium text-sm mb-1 uppercase tracking-wider">AI Insight Generated</h4>
                                            <p className="text-zoho-text text-sm leading-relaxed">{aiInsight}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <DataVisualizer />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {csvData && <AIChatBox />}
        </div>
    );
}

export default App;
import { useState, useMemo, useRef } from 'react';
import { BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Settings2, BarChart3, PieChart as PieIcon, TrendingUp, Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import { useDataStore } from '../store/useDataStore';
import { getNumericColumns, getCategoricalColumns, aggregateData } from '../utils/dataEngine';

const CHART_COLORS = ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'];

export default function DataVisualizer() {
    const { csvData, activeData } = useDataStore();
    
    // Refs for image export
    const barRef = useRef(null);
    const pieRef = useRef(null);
    const areaRef = useRef(null);

    const displayData = activeData || csvData;

    const numericCols = useMemo(() => getNumericColumns(displayData), [displayData]);
    const categoryCols = useMemo(() => getCategoricalColumns(displayData), [displayData]);

    const [selectedX, setSelectedX] = useState(categoryCols[0] || '');
    const [selectedY, setSelectedY] = useState(numericCols[0] || '');

    const chartData = useMemo(() => {
        if (!displayData) return [];
        return aggregateData(displayData, selectedX, selectedY).slice(0, 15);
    }, [displayData, selectedX, selectedY]);

    if (!displayData || displayData.length === 0 || !selectedX || !selectedY) return null;

    const exportToPNG = async (ref, fileName) => {
        if (!ref.current) return;
        try {
            const canvas = await html2canvas(ref.current, { 
                backgroundColor: '#161a25',
                scale: 2 // Higher resolution for professional exports
            });
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.download = `${fileName}.png`;
            link.href = dataUrl;
            link.click();
        } catch (error) {
            console.error("Failed to export chart", error);
        }
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#121620]/95 backdrop-blur-md border border-zoho-border p-4 rounded-xl shadow-2xl">
                    <p className="text-zoho-muted text-xs uppercase tracking-wider mb-2">{label || payload[0].name}</p>
                    <p className="text-zoho-text font-bold text-xl flex items-baseline gap-1">
                        {Number(payload[0].value).toLocaleString()}
                        <span className="text-zoho-muted text-xs font-normal">{selectedY}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="flex flex-col gap-6 mt-2">
            <div className="bg-[#161a25]/80 backdrop-blur-md border border-zoho-border p-4 rounded-2xl flex flex-wrap justify-between items-center shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-zoho-primary/20 rounded-lg">
                        <Settings2 className="text-zoho-primary" size={20} />
                    </div>
                    <h3 className="text-zoho-text font-medium">Global Dashboard Filters</h3>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-zoho-muted uppercase tracking-wider text-xs">Dimension (X):</span>
                        <select value={selectedX} onChange={(e) => setSelectedX(e.target.value)} className="bg-[#080b14] border border-zoho-border text-sm text-zoho-text rounded-lg px-4 py-2 outline-none focus:border-zoho-secondary transition-colors cursor-pointer">
                            {categoryCols.map(col => <option key={col} value={col}>{col}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-zoho-muted uppercase tracking-wider text-xs">Metric (Y):</span>
                        <select value={selectedY} onChange={(e) => setSelectedY(e.target.value)} className="bg-[#080b14] border border-zoho-border text-sm text-zoho-text rounded-lg px-4 py-2 outline-none focus:border-zoho-secondary transition-colors cursor-pointer">
                            {numericCols.map(col => <option key={col} value={col}>{col}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div ref={barRef} className="xl:col-span-2 bg-[#161a25]/60 border border-zoho-border rounded-2xl p-6 shadow-xl flex flex-col relative group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <BarChart3 className="text-zoho-secondary" size={18} />
                            <h4 className="text-zoho-text font-medium text-lg">Performance Comparison</h4>
                        </div>
                        <button onClick={() => exportToPNG(barRef, 'performance_comparison')} className="text-zoho-muted hover:text-white p-2 rounded-lg hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all cursor-pointer" title="Download Chart">
                            <Download size={18} />
                        </button>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2a3143" horizontal={true} vertical={false} />
                                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(1)}k` : val} />
                                <YAxis type="category" dataKey={selectedX} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={100} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff05' }} />
                                <Bar dataKey={selectedY} fill="#3b82f6" radius={[0, 6, 6, 0]} barSize={28} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div ref={pieRef} className="bg-[#161a25]/60 border border-zoho-border rounded-2xl p-6 shadow-xl flex flex-col relative group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <PieIcon className="text-zoho-accent" size={18} />
                            <h4 className="text-zoho-text font-medium text-lg">Distribution Analysis</h4>
                        </div>
                        <button onClick={() => exportToPNG(pieRef, 'distribution_analysis')} className="text-zoho-muted hover:text-white p-2 rounded-lg hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all cursor-pointer" title="Download Chart">
                            <Download size={18} />
                        </button>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={chartData} dataKey={selectedY} nameKey={selectedX} cx="50%" cy="50%" outerRadius={110} innerRadius={70} stroke="none" paddingAngle={3}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8', paddingTop: '20px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div ref={areaRef} className="xl:col-span-3 bg-[#161a25]/60 border border-zoho-border rounded-2xl p-6 shadow-xl flex flex-col relative group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="text-zoho-primary" size={18} />
                            <h4 className="text-zoho-text font-medium text-lg">Trend Overview</h4>
                        </div>
                        <button onClick={() => exportToPNG(areaRef, 'trend_overview')} className="text-zoho-muted hover:text-white p-2 rounded-lg hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all cursor-pointer" title="Download Chart">
                            <Download size={18} />
                        </button>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2a3143" vertical={false} />
                                <XAxis dataKey={selectedX} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(1)}k` : val} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey={selectedY} stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorGradient)" activeDot={{ r: 6, fill: '#ec4899', stroke: 'none' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
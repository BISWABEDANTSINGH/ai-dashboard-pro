import { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDataStore } from '../store/useDataStore';
import { getNumericColumns, getCategoricalColumns, aggregateData } from '../utils/dataEngine';

const CHART_COLORS = ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'];

export default function DataVisualizer() {
    const { csvData, activeData } = useDataStore();
    const [chartType, setChartType] = useState('bar');

    // Use activeData if the AI has filtered it, otherwise fallback to the original csvData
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

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#121620] border border-zoho-border p-4 rounded-xl shadow-2xl">
                    <p className="text-zoho-muted text-xs uppercase tracking-wider mb-2">{label || payload[0].name}</p>
                    <p className="text-zoho-text font-semibold text-lg">
                        {Number(payload[0].value).toLocaleString()}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-card-gradient border border-zoho-border rounded-xl mt-6 overflow-hidden shadow-2xl">
            <div className="border-b border-zoho-border p-4 bg-[#161a25] flex flex-wrap justify-between items-center gap-4">
                <div className="flex gap-2">
                    {['bar', 'line', 'pie'].map(type => (
                        <button 
                            key={type}
                            onClick={() => setChartType(type)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${chartType === type ? 'bg-zoho-secondary/20 text-zoho-secondary border border-zoho-secondary/30' : 'text-zoho-muted hover:bg-zoho-border hover:text-zoho-text'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
                <div className="flex gap-3">
                    <select value={selectedX} onChange={(e) => setSelectedX(e.target.value)} className="bg-[#080b14] border border-zoho-border text-xs text-zoho-text rounded-md px-3 py-2 outline-none focus:border-zoho-secondary">
                        {categoryCols.map(col => <option key={col} value={col}>{col}</option>)}
                    </select>
                    <select value={selectedY} onChange={(e) => setSelectedY(e.target.value)} className="bg-[#080b14] border border-zoho-border text-xs text-zoho-text rounded-md px-3 py-2 outline-none focus:border-zoho-secondary">
                        {numericCols.map(col => <option key={col} value={col}>{col}</option>)}
                    </select>
                </div>
            </div>

            <div className="p-6 h-[450px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'bar' ? (
                        <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2a3143" horizontal={true} vertical={false} />
                            <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(1)}k` : val} />
                            <YAxis type="category" dataKey={selectedX} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={100} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff05' }} />
                            <Bar dataKey={selectedY} fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
                        </BarChart>
                    ) : chartType === 'pie' ? (
                        <PieChart>
                            <Pie data={chartData} dataKey={selectedY} nameKey={selectedX} cx="50%" cy="50%" outerRadius={150} innerRadius={80} stroke="none" paddingAngle={2}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                        </PieChart>
                    ) : (
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2a3143" vertical={false} />
                            <XAxis dataKey={selectedX} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Line type="monotone" dataKey={selectedY} stroke="#a855f7" strokeWidth={3} dot={{ fill: '#080b14', stroke: '#a855f7', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#ec4899', stroke: 'none' }} />
                        </LineChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
}
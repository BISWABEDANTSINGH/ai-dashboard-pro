import { create } from 'zustand';

export const useDataStore = create((set, get) => ({
    csvData: null,
    activeData: null,
    fileName: '',
    isUploading: false,
    aiInsight: null,
    chatHistory: [],
    
    // New states for dashboard view
    currentView: 'upload', // 'upload' | 'dashboard'
    isEmailing: false,
    emailSuccess: false,
    
    setUploading: (status) => set({ isUploading: status }),
    setData: (data, name) => set({ 
        csvData: data, 
        activeData: data, 
        fileName: name, 
        isUploading: false,
        currentView: 'dashboard' // Switch view immediately on load
    }),
    addChatMessage: (msg) => set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
    
    applyAiResponse: (aiResponse) => {
        const { csvData } = get();
        let newData = [...csvData];
        const { action, insight } = aiResponse;

        if (action && action.type !== 'none') {
            if (action.type === 'sort') {
                newData.sort((a, b) => (a[action.column] > b[action.column] ? 1 : -1));
            } else if (action.type === 'top') {
                newData.sort((a, b) => (Number(b[action.column]) - Number(a[action.column])));
                if (action.limit) newData = newData.slice(0, action.limit);
            } else if (action.type === 'bottom') {
                newData.sort((a, b) => (Number(a[action.column]) - Number(b[action.column])));
                if (action.limit) newData = newData.slice(0, action.limit);
            } else if (action.type === 'filter') {
                newData = newData.filter(row => String(row[action.column]).toLowerCase().includes(String(action.value).toLowerCase()));
            }
        }

        set({ activeData: newData, aiInsight: insight });
    },
    
    setEmailing: (status) => set({ isEmailing: status }),
    setEmailSuccess: (status) => set({ emailSuccess: status }),
    
    resetData: () => set({ 
        csvData: null, 
        activeData: null, 
        fileName: '', 
        isUploading: false, 
        aiInsight: null, 
        chatHistory: [],
        currentView: 'upload',
        emailSuccess: false
    })
}));
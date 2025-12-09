import React, { createContext, useContext, useState } from 'react';

// 1. Create Context
const TabsContext = createContext();

// 2. Parent Component
const Tabs = ({ children, defaultIndex = 0 }) => {
    const [activeTabIndex, setActiveTabIndex] = useState(defaultIndex);

    return (
        <TabsContext.Provider value={{ activeTabIndex, setActiveTabIndex }}>
            <div className="tabs-container">
                {children}
            </div>
        </TabsContext.Provider>
    );
};

// 3. Child Components

// Tabs.List: Container for tab headers
Tabs.List = ({ children }) => {
    return (
        <div className="tabs-list" style={{ display: 'flex', borderBottom: '1px solid #ccc', marginBottom: '10px' }}>
            {children}
        </div>
    );
};

// Tabs.Tab: Individual clickable tab
Tabs.Tab = ({ children, index }) => {
    const { activeTabIndex, setActiveTabIndex } = useContext(TabsContext);
    const isActive = activeTabIndex === index;

    return (
        <button
            onClick={() => setActiveTabIndex(index)}
            style={{
                padding: '10px 20px',
                border: 'none',
                background: 'none',
                borderBottom: isActive ? '2px solid blue' : 'none',
                fontWeight: isActive ? 'bold' : 'normal',
                cursor: 'pointer',
                color: isActive ? 'blue' : 'inherit'
            }}
        >
            {children}
        </button>
    );
};

// Tabs.Panel: Content area
Tabs.Panel = ({ children, index }) => {
    const { activeTabIndex } = useContext(TabsContext);

    if (activeTabIndex !== index) return null;

    return (
        <div className="tabs-panel" style={{ padding: '10px' }}>
            {children}
        </div>
    );
};

export default Tabs;

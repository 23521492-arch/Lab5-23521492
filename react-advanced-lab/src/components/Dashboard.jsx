import React, { useState, useMemo, memo, useCallback } from 'react';

// Generate a large list of items
const generateItems = (count) => {
    const items = [];
    for (let i = 0; i < count; i++) {
        items.push({
            id: i,
            name: `Item ${i}`,
            value: Math.floor(Math.random() * 1000),
        });
    }
    return items;
};

// Exercise 2.1 - Step 2: Wrap ListItem in React.memo
const ListItem = memo(({ item, onDelete }) => {
    // console.log(`Rendering Item ${item.id}`); // Uncomment to verify optimization
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px', borderBottom: '1px solid #eee' }}>
            <span>{item.name} (Value: {item.value})</span>
            <button onClick={() => onDelete(item.id)} style={{ padding: '2px 5px', fontSize: '0.8em', backgroundColor: '#ff4444', color: 'white' }}>
                Delete
            </button>
        </div>
    );
});

const LargeList = ({ items, onDelete }) => {
    return (
        <div style={{ height: '300px', overflowY: 'auto', border: '1px solid #ddd', marginTop: '10px' }}>
            {items.map((item) => (
                <ListItem key={item.id} item={item} onDelete={onDelete} />
            ))}
        </div>
    );
};

const Dashboard = () => {
    const [items, setItems] = useState(generateItems(10000));
    const [darkTheme, setDarkTheme] = useState(false);
    const [sortBy, setSortBy] = useState('value'); // 'value' or 'name'

    // Exercise 2.1 - Step 1: Wrap sorting logic with useMemo
    const sortedItems = useMemo(() => {
        console.log('Sorting items...'); // Verify this only logs when items or sortBy changes
        return [...items].sort((a, b) => {
            if (sortBy === 'value') {
                return a.value - b.value;
            } else {
                return a.name.localeCompare(b.name);
            }
        });
    }, [items, sortBy]);
    // Dependency array ensures it re-runs ONLY when items or sortBy changes, not on theme toggle.

    // Exercise 2.2 - Step 1: Wrap handleDelete with useCallback
    const handleDelete = useCallback((id) => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    }, []);
    // Empty dependency array (if it doesn't depend on props/state directly, or use functional update)
    // Functional update `setItems` is stable, so this callback is stable.

    const themeStyle = {
        backgroundColor: darkTheme ? '#333' : '#fff',
        color: darkTheme ? '#fff' : '#000',
        padding: '20px',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
    };

    return (
        <div style={themeStyle} className="card">
            <h2>Exercise 2.1 & 2.2: Performance Dashboard</h2>

            <div style={{ marginBottom: '15px' }}>
                <button onClick={() => setDarkTheme(!darkTheme)} style={{ marginRight: '10px' }}>
                    Toggle Theme ({darkTheme ? 'Dark' : 'Light'})
                </button>
                <button onClick={() => setSortBy(sortBy === 'value' ? 'name' : 'value')}>
                    Sort by {sortBy === 'value' ? 'Name' : 'Value'}
                </button>
            </div>

            <p>Total Items: {items.length}</p>

            <LargeList items={sortedItems} onDelete={handleDelete} />
        </div>
    );
};

export default Dashboard;

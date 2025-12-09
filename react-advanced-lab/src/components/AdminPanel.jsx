import React from 'react';

const AdminPanel = () => {
    // Simulate heavy component
    return (
        <div className="card" style={{ borderColor: 'gold' }}>
            <h2>Admin Panel (Secret Area)</h2>
            <p>This component was loaded lazily! It contains heavy charting libraries (simulated).</p>
            <div style={{ height: '200px', background: 'linear-gradient(45deg, #ff0000, #ffff00)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'black', fontWeight: 'bold' }}>
                HEAVY CHART
            </div>
        </div>
    );
};

export default AdminPanel;

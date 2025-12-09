import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    // Render into document.body or a specific portal root
    return ReactDOM.createPortal(
        <div
            className="modal-overlay"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000
            }}
            onClick={onClose} // Close when clicking overlay
        >
            <div
                className="modal-content"
                style={{
                    backgroundColor: 'white',
                    color: 'black',
                    padding: '20px',
                    borderRadius: '8px',
                    minWidth: '300px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                onClick={(e) => e.stopPropagation()} // Prevent click from bubbling to overlay close
            >
                <button
                    onClick={onClose}
                    style={{ float: 'right', border: 'none', background: 'none', fontSize: '1.2em', cursor: 'pointer', color: '#333' }}
                >
                    &times;
                </button>
                {children}
            </div>
        </div>,
        document.body // Portal Target
    );
};

export default Modal;

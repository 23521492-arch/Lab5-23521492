import React, { useReducer, useEffect } from 'react';

// Finite State Machine constants
const STATUS = {
    IDLE: 'idle',
    LOADING: 'loading',
    RESOLVED: 'resolved',
    REJECTED: 'rejected',
};

const actionTypes = {
    FETCH_INIT: 'FETCH_INIT',
    FETCH_SUCCESS: 'FETCH_SUCCESS',
    FETCH_FAILURE: 'FETCH_FAILURE',
};

const initialState = {
    status: STATUS.IDLE,
    data: null,
    error: null,
};

function userReducer(state, action) {
    switch (action.type) {
        case actionTypes.FETCH_INIT:
            if (state.status === STATUS.LOADING) return state; // Already loading
            return { ...state, status: STATUS.LOADING, error: null };

        case actionTypes.FETCH_SUCCESS:
            if (state.status !== STATUS.LOADING) {
                // Prevent transition to SUCCESS if not LOADING
                console.warn(`Invalid transition: ${state.status} -> ${STATUS.RESOLVED}`);
                return state;
            }
            return { ...state, status: STATUS.RESOLVED, data: action.payload, error: null };

        case actionTypes.FETCH_FAILURE:
            if (state.status !== STATUS.LOADING) {
                // Prevent transition to FAILURE if not LOADING
                console.warn(`Invalid transition: ${state.status} -> ${STATUS.REJECTED}`);
                return state;
            }
            return { ...state, status: STATUS.REJECTED, error: action.payload };

        default:
            return state;
    }
}

// Mock API Call
const fetchUserData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.5) {
                resolve({ name: 'Alice', email: 'alice@example.com', role: 'Admin' });
            } else {
                reject(new Error('Failed to fetch user data'));
            }
        }, 1500);
    });
};

const UserProfile = () => {
    const [state, dispatch] = useReducer(userReducer, initialState);

    const handleFetch = () => {
        dispatch({ type: actionTypes.FETCH_INIT });
        fetchUserData()
            .then((data) => {
                dispatch({ type: actionTypes.FETCH_SUCCESS, payload: data });
            })
            .catch((error) => {
                dispatch({ type: actionTypes.FETCH_FAILURE, payload: error.message });
            });
    };

    return (
        <div className="card">
            <h2>Exercise 1.1: User Profile (useReducer)</h2>

            <div className="profile-content">
                {state.status === STATUS.IDLE && <p>Click the button to fetch user profile.</p>}

                {state.status === STATUS.LOADING && (
                    <div className="spinner" aria-label="loading">Loading...</div>
                )}

                {state.status === STATUS.RESOLVED && state.data && (
                    <div className="user-details">
                        <p><strong>Name:</strong> {state.data.name}</p>
                        <p><strong>Email:</strong> {state.data.email}</p>
                        <p><strong>Role:</strong> {state.data.role}</p>
                    </div>
                )}

                {state.status === STATUS.REJECTED && (
                    <div className="error-message" style={{ color: 'red' }}>
                        Error: {state.error}
                    </div>
                )}
            </div>

            <button onClick={handleFetch} disabled={state.status === STATUS.LOADING}>
                {state.status === STATUS.LOADING ? 'Fetching...' : 'Fetch User'}
            </button>
        </div>
    );
};

export default UserProfile;

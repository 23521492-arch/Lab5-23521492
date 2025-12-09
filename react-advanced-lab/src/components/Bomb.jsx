import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

const Bomb = () => {
    throw new Error('Boom!');
    return <div>I will never render</div>;
};

const ErrorFallback = ({ error, resetErrorBoundary }) => {
    return (
        <div role="alert" style={{ color: 'red', border: '1px solid red', padding: '10px' }}>
            <p>Something went wrong:</p>
            <pre>{error.message}</pre>
            <button onClick={resetErrorBoundary}>Try again</button>
        </div>
    );
};

export { Bomb, ErrorFallback };

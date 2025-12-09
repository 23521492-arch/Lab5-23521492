import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from 'react-error-boundary';
import { Bomb, ErrorFallback } from '../components/Bomb';

// Exercise 4.2: Testing Error Boundaries
describe('ErrorBoundary', () => {
    // Silence console.error during this test suite to keep output clean
    const originalError = console.error;

    beforeAll(() => {
        console.error = vi.fn();
    });

    afterAll(() => {
        console.error = originalError;
    });

    it('should catch error and render fallback UI', () => {
        // Arrange & Act
        render(
            <ErrorBoundary FallbackComponent={ErrorFallback}>
                <Bomb />
            </ErrorBoundary>
        );

        // Assert
        expect(screen.getByRole('alert')).toBeInTheDocument();
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
        expect(screen.getByText(/boom!/i)).toBeInTheDocument();

        // Ensure console.error was called (by React) but suppressed in output
        expect(console.error).toHaveBeenCalled();
    });
});

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '../components/LoginForm';

// Exercise 4.1: Integration Testing a Form
describe('LoginForm Integration', () => {
    it('should submit the form and show success message', async () => {
        // Arrange
        const user = userEvent.setup();
        render(<LoginForm />);

        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /login/i });

        // Act
        await user.type(emailInput, 'test@example.com');
        await user.type(passwordInput, 'password123');
        await user.click(submitButton);

        // Assert
        // We expect the "Welcome back" text to appear after the async mock submission
        const successMessage = await screen.findByText(/welcome back/i);
        expect(successMessage).toBeInTheDocument();
        expect(successMessage).toHaveTextContent('test@example.com');
    });
});

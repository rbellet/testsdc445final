import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('shows whatever is typed in the text field on the page', () => {
    render(<App />);

    const input = screen.getByLabelText(/type here/i);
    fireEvent.change(input, { target: { value: 'hello world' } });

    expect(screen.getByText('hello world')).toBeInTheDocument();
  });

  test('adds two valid numbers and displays the result', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/first number/i), { target: { value: '12' } });
    fireEvent.change(screen.getByLabelText(/second number/i), { target: { value: '18' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));

    expect(screen.getByText('30')).toBeInTheDocument();
  });

  test('rejects non-numeric input in the number fields', () => {
    render(<App />);

    const firstNumberInput = screen.getByLabelText(/first number/i);
    const secondNumberInput = screen.getByLabelText(/second number/i);

    fireEvent.change(firstNumberInput, { target: { value: 'abc' } });
    fireEvent.change(secondNumberInput, { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));

    expect(screen.getByText(/please enter numbers only/i)).toBeInTheDocument();
    expect(firstNumberInput).toHaveValue('');
  });

  test('clears all typed text and numerical values', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/type here/i), { target: { value: 'hello' } });
    fireEvent.change(screen.getByLabelText(/first number/i), { target: { value: '12' } });
    fireEvent.change(screen.getByLabelText(/second number/i), { target: { value: '18' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));
    fireEvent.click(screen.getByRole('button', { name: /clear/i }));

    expect(screen.getByLabelText(/type here/i)).toHaveValue('');
    expect(screen.getByLabelText(/first number/i)).toHaveValue('');
    expect(screen.getByLabelText(/second number/i)).toHaveValue('');
    expect(screen.queryByText('hello')).not.toBeInTheDocument();
    expect(screen.queryByText('30')).not.toBeInTheDocument();
  });
});

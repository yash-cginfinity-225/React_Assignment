import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('adds a task and displays it', () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/add a task/i), {
    target: { value: 'Test Task' }
  });
  fireEvent.click(screen.getByText(/add/i));
  expect(screen.getByText('Test Task')).toBeInTheDocument();
});
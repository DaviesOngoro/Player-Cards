import { render, screen } from '@testing-library/react';
import App from './App';

test('renders players from roster', () => {
  render(<App />);
  expect(screen.getByText(/Zara/i)).toBeInTheDocument();
});

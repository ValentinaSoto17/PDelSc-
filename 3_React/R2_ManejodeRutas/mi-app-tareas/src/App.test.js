import { render, screen } from '@testing-library/react';
import App from './App';

test('muestra el encabezado de TareasApp', () => {
  render(<App />);
  expect(screen.getByText(/TareasApp/i, { selector: '.logo-text' })).toBeInTheDocument();
});

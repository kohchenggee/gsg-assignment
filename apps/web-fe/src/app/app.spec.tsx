import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';

import App from './app';

function renderApp(initialEntry = '/classes') {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('App', () => {
  it('should render successfully', () => {
    const { baseElement } = renderApp();
    expect(baseElement).toBeTruthy();
  });

  it('should redirect from root to classes', () => {
    renderApp('/');

    expect(screen.getByRole('tab', { name: 'Classes' })).toBeTruthy();
  });

  it('should render the header', () => {

    renderApp();

    expect(screen.getByText('School Portal')).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Classes' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Teachers' })).toBeTruthy();
  });
});

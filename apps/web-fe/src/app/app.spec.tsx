import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

import App from './app';

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>,
  );
}

describe('App', () => {
  it('should render successfully', () => {
    window.history.pushState({}, '', '/classes');
    const { baseElement } = renderApp();
    expect(baseElement).toBeTruthy();
  });

  it('should render the header', () => {
    window.history.pushState({}, '', '/classes');

    renderApp();

    expect(screen.getByText('School Portal')).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Classes' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Teachers' })).toBeTruthy();
  });
});

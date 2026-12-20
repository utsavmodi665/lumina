import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from './App.jsx';

afterEach(() => vi.restoreAllMocks());

function mockFetch(ok, body) {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok, status: ok ? 200 : 500, json: () => Promise.resolve(body) })));
}

test('renders header, hero, metrics and WhatsApp button', async () => {
  mockFetch(true, [{ id: 1, name: 'Wall A', category: 'Indoor', pitch: 'P2', size: '2 x 1 m' }]);
  render(<App />);
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getByText('10+')).toBeInTheDocument();
  expect(screen.getByText('500+')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /whatsapp/i })).toBeInTheDocument();
  expect(await screen.findByText('Wall A')).toBeInTheDocument();
});

test('falls back to sample displays when the API fails', async () => {
  mockFetch(false, {});
  render(<App />);
  await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument());
  expect(screen.getByText('Outdoor billboard')).toBeInTheDocument();
});

test('category chips filter displays', async () => {
  mockFetch(false, {});
  render(<App />);
  await screen.findByText('Outdoor billboard');
  await userEvent.click(screen.getByRole('button', { name: 'Indoor' }));
  expect(screen.queryByText('Outdoor billboard')).not.toBeInTheDocument();
  expect(screen.getByText('Indoor fine-pitch wall')).toBeInTheDocument();
});

test('mobile menu toggles', async () => {
  mockFetch(false, {});
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument();
});

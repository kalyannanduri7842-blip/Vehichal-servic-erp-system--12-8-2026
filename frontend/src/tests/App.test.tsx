import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';

vi.mock('../services/api', () => ({
  api: {
    get: vi.fn().mockResolvedValue({ data: { data: { categories: [], packages: [], branches: [] } } }),
    post: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('AUTOCARE PRO Frontend', () => {
  it('renders landing login portal with 5 role demo accounts', () => {
    render(<App />);
    expect(screen.getAllByText(/AUTOCARE PRO/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Customer Portal')).toBeInTheDocument();
    expect(screen.getByText('Service Advisor')).toBeInTheDocument();
    expect(screen.getByText('Mechanic Bay')).toBeInTheDocument();
    expect(screen.getByText('Center Admin')).toBeInTheDocument();
    expect(screen.getByText('Super Admin')).toBeInTheDocument();
  });
});

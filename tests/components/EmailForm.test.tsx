import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import EmailForm from '@/components/ui/EmailForm';

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('EmailForm', () => {
  it('renderiza campo de email e botão', () => {
    render(<EmailForm source="hero-cta" />);
    expect(screen.getByPlaceholderText('seu@email.com')).toBeInTheDocument();
    expect(screen.getByText('Quero Participar')).toBeInTheDocument();
  });

  it('não chama fetch para email inválido', async () => {
    const mockFetch = vi.fn();
    global.fetch = mockFetch;

    render(<EmailForm source="hero-cta" />);
    const input = screen.getByPlaceholderText('seu@email.com');

    fireEvent.change(input, { target: { value: 'invalid' } });
    fireEvent.submit(input.closest('form')!);

    // Wait for async validation
    await waitFor(() => {
      expect(mockFetch).not.toHaveBeenCalled();
    });
  });

  it('chama fetch com email válido', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true, message: 'OK' }),
    });
    global.fetch = mockFetch;

    render(<EmailForm source="hero-cta" />);
    const input = screen.getByPlaceholderText('seu@email.com');
    const button = screen.getByText('Quero Participar');

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith('/api/subscribe', expect.objectContaining({
        method: 'POST',
      }));
    });
  });

  it('exibe mensagem de sucesso', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true, message: 'OK' }),
    });

    render(<EmailForm source="footer-cta" />);
    const input = screen.getByPlaceholderText('seu@email.com');

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(screen.getByText('Quero Participar'));

    await waitFor(() => {
      expect(screen.getByText(/lista VIP/)).toBeInTheDocument();
    });
  });

  it('exibe mensagem de erro do servidor', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ success: false, message: 'Email já cadastrado' }),
    });

    render(<EmailForm source="hero-cta" />);
    const input = screen.getByPlaceholderText('seu@email.com');

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(screen.getByText('Quero Participar'));

    await waitFor(() => {
      expect(screen.getByText('Email já cadastrado')).toBeInTheDocument();
    });
  });
});

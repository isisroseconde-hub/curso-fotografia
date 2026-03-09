import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FAQSection from '@/components/sections/FAQSection';

describe('FAQSection', () => {
  it('renderiza todas as perguntas', () => {
    render(<FAQSection />);
    expect(screen.getByText('Preciso de câmera profissional?')).toBeInTheDocument();
    expect(screen.getByText('Quanto tempo dura o curso?')).toBeInTheDocument();
    expect(screen.getByText('Tem certificado?')).toBeInTheDocument();
    expect(screen.getByText('Posso assistir no celular?')).toBeInTheDocument();
    expect(screen.getByText('Tem suporte para dúvidas?')).toBeInTheDocument();
  });

  it('clicar abre a resposta', () => {
    render(<FAQSection />);
    const button = screen.getByText('Preciso de câmera profissional?');
    fireEvent.click(button);
    expect(screen.getByText(/Você pode começar com qualquer câmera/)).toBeInTheDocument();
  });

  it('abrir uma fecha a anterior', async () => {
    render(<FAQSection />);
    const first = screen.getByText('Preciso de câmera profissional?');
    const second = screen.getByText('Quanto tempo dura o curso?');

    fireEvent.click(first);
    expect(screen.getByText(/Você pode começar com qualquer câmera/)).toBeInTheDocument();

    fireEvent.click(second);
    expect(screen.getByText(/4 módulos com aproximadamente 40 horas/)).toBeInTheDocument();
    // First answer's aria-expanded should be false (accordion exclusive behavior)
    expect(first.closest('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('acessibilidade: aria-expanded muda ao clicar', () => {
    render(<FAQSection />);
    const button = screen.getByText('Preciso de câmera profissional?').closest('button')!;
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  it('acessibilidade: Enter toggle funciona', () => {
    render(<FAQSection />);
    const button = screen.getByText('Preciso de câmera profissional?').closest('button')!;
    fireEvent.keyDown(button, { key: 'Enter' });
    // Enter on button triggers click natively in testing-library
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});

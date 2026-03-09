import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Header from '@/components/layout/Header';

// Mock useScrollSpy
vi.mock('@/hooks/useScrollSpy', () => ({
  useScrollSpy: () => 'hero',
}));

describe('Header', () => {
  it('renderiza os links de navegação', () => {
    render(<Header />);
    expect(screen.getByText('Curso')).toBeInTheDocument();
    expect(screen.getByText('Módulos')).toBeInTheDocument();
    expect(screen.getByText('Instrutor')).toBeInTheDocument();
    expect(screen.getByText('FAQ')).toBeInTheDocument();
  });

  it('renderiza o botão CTA', () => {
    render(<Header />);
    expect(screen.getByText('Quero Participar')).toBeInTheDocument();
  });

  it('renderiza o logo', () => {
    render(<Header />);
    expect(screen.getByText('Curso de Fotografia')).toBeInTheDocument();
  });

  it('toggle do menu mobile', () => {
    render(<Header />);
    const hamburger = screen.getByLabelText('Abrir menu');
    fireEvent.click(hamburger);
    // After opening, all links should appear in mobile menu too
    const modulos = screen.getAllByText('Módulos');
    expect(modulos.length).toBeGreaterThanOrEqual(2);
  });

  it('link ativo recebe destaque em gold', () => {
    render(<Header />);
    const cursoLinks = screen.getAllByText('Curso');
    // Desktop link for "Curso" (href #hero) — hero is active section
    const desktopLink = cursoLinks[0];
    expect(desktopLink.className).toContain('text-brand-gold');
  });
});

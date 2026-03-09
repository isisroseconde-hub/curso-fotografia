import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HeroSection from '@/components/sections/HeroSection';

describe('HeroSection', () => {
  it('renderiza sem crash', () => {
    render(<HeroSection />);
    expect(screen.getByText('Domine a Arte da Fotografia')).toBeInTheDocument();
  });

  it('contém o H1', () => {
    render(<HeroSection />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toBeInTheDocument();
  });

  it('contém o botão CTA', () => {
    render(<HeroSection />);
    expect(screen.getByText('Quero Participar')).toBeInTheDocument();
  });

  it('contém o subtítulo', () => {
    render(<HeroSection />);
    expect(screen.getByText(/técnicas profissionais/)).toBeInTheDocument();
  });
});

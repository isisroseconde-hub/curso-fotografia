import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Home from '@/app/page';

describe('Home page', () => {
  it('renderiza sem crash', () => {
    render(<Home />);
    expect(screen.getByText('Domine a Arte da Fotografia')).toBeInTheDocument();
  });
});

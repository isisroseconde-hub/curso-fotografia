export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-white/10 py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-brand-white/50 text-sm">
          &copy; {new Date().getFullYear()} Curso de Fotografia. Todos os direitos reservados.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-brand-white/50 hover:text-brand-gold transition-colors text-sm">
            Instagram
          </a>
          <a href="#" className="text-brand-white/50 hover:text-brand-gold transition-colors text-sm">
            YouTube
          </a>
          <a href="#" className="text-brand-white/50 hover:text-brand-gold transition-colors text-sm">
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}

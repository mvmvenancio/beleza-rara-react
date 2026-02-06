// src/components/Header.jsx
import { useEffect, useState } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-header py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
        {/* Título "Beleza Rara" com cor e tamanho melhorados */}
        <h1 className={`text-2xl md:text-3xl font-serif tracking-[0.3em] transition-colors ${isScrolled ? 'text-dark' : 'text-white'}`}>
          BELEZA <span className="italic font-light">RARA</span>
        </h1>

        <nav className="hidden md:flex gap-10">
          {['Serviços', 'Sobre', 'Galeria', 'Contato'].map((item) => (
            <a
              key={item}
              href={item === 'Serviços' ? '#servicos' : `#${item.toLowerCase()}`}
              className={`text-[10px] uppercase tracking-[0.2em] font-medium hover:text-secondary transition-colors ${isScrolled ? 'text-dark' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <a href="#contato" className="hidden md:block border border-secondary px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-white transition-all text-secondary font-semibold">
          Agendar
        </a>
      </div>
    </header>
  );
};

export default Header;
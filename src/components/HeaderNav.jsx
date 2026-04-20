import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navigation = [
  { name: 'Domus', href: '#home', label: 'Home' },
  { name: 'De Me', href: '#about', label: 'About' },
  { name: 'Artes / CV', href: '#skills', label: 'Skills/CV' },
  { name: 'Proiecta', href: '#projects', label: 'Projects' },
  { name: 'Contactus', href: '#contact', label: 'Contact' },
  { name: 'Causae criminales', href: '#case', label: 'Criminal Cases' }
];

export default function HeaderNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-b border-cyan-500/30">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-sm">CC</span>
            </div>
            <span className="text-cyan-400 font-semibold text-lg">CriminalCase</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-cyan-300 hover:text-cyan-400 transition-colors duration-300 font-medium relative group"
                title={item.label}
              >
                {item.name}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300 group-hover:w-full"></div>
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-lg border-t border-cyan-500/30">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-cyan-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-md transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                  title={item.label}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
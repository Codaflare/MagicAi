import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wand2, LayoutDashboard, BookOpen, CreditCard, Github, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Playground', href: '/playground', icon: Wand2 },
    { name: 'Docs', href: '/docs', icon: BookOpen },
    { name: 'Pricing', href: '/pricing', icon: CreditCard },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Wand2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">MagicAI</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                    location.pathname === link.href ? 'text-brand-400' : 'text-zinc-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/playground"
                className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-500/20"
              >
                Start Generating
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-zinc-950 px-4 py-4 space-y-2"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <link.icon className="w-5 h-5 text-brand-400" />
                <span className="font-medium">{link.name}</span>
              </Link>
            ))}
            <Link
              to="/playground"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center w-full bg-brand-500 text-white p-3 rounded-xl font-semibold"
            >
              Start Generating
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="border-t border-white/10 py-12 bg-zinc-950">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center space-x-2 mb-4">
            <Wand2 className="w-6 h-6 text-brand-500" />
            <span className="font-display font-bold text-xl tracking-tight">MagicAI</span>
          </Link>
          <p className="text-zinc-400 max-w-sm">
            The ultimate AI code agent for ITsMagic Game Engine. Generate mechanics, 
            components, and logic in seconds.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><Link to="/playground" className="hover:text-brand-400">Playground</Link></li>
            <li><Link to="/docs" className="hover:text-brand-400">Documentation</Link></li>
            <li><Link to="/pricing" className="hover:text-brand-400">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Community</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><a href="https://github.com/ITsMagic-Software/Documentation" target="_blank" rel="noreferrer" className="hover:text-brand-400">ITsMagic Docs</a></li>
            <li><a href="#" className="hover:text-brand-400 flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/5 text-center text-zinc-500 text-sm">
        © {new Date().getFullYear()} MagicAI. Built for ITsMagic developers.
      </div>
    </div>
  </footer>
);

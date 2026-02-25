import { useState } from 'react'
import lmiLogo from '../../assets/lmi-logo.png'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { NAV_LINKS } from '../../lib/constants'
import Button from '../ui/Button'

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { scrollDirection, scrollY } = useScrollDirection()

  const isScrolled = scrollY > 50
  const isHidden = scrollDirection === 'down' && scrollY > 400 && !isMobileOpen

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-lg border-b border-slate-200/50 shadow-glass'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center">
              <img
                src={lmiLogo}
                alt="Leadership Management International"
                className={`h-10 sm:h-12 w-auto transition-all duration-300 ${
                  isScrolled ? '' : 'mix-blend-multiply brightness-0 invert'
                }`}
              />
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isScrolled
                      ? 'text-slate-600 hover:text-navy'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button
                href="#contact"
                variant={isScrolled ? 'primary' : 'ghost'}
                size="sm"
              >
                Let's Talk
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-navy/95 backdrop-blur-lg lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-2xl font-semibold text-white hover:text-blue-light transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.1 }}
              >
                <Button
                  href="#contact"
                  variant="primary"
                  size="lg"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Let's Talk
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

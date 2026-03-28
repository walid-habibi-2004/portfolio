import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../contexts/ThemeContext'
import { motion } from 'framer-motion'
import { LuMoon, LuSun } from 'react-icons/lu'
import './Navbar.css'

const Navbar = ({ changeLanguage, currentLanguage }) => {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <motion.div
          className="navbar-logo"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          WH
        </motion.div>

        <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li><a onClick={() => scrollToSection('hero')}>{t('nav.home')}</a></li>
          <li><a onClick={() => scrollToSection('about')}>{t('nav.about')}</a></li>
          <li><a onClick={() => scrollToSection('skills')}>{t('nav.skills')}</a></li>
          <li><a onClick={() => scrollToSection('projects')}>{t('nav.projects')}</a></li>
          <li><a onClick={() => scrollToSection('experience')}>{t('nav.experience')}</a></li>
          <li><a onClick={() => scrollToSection('education')}>{t('nav.education')}</a></li>
          <li><a onClick={() => scrollToSection('certifications')}>{t('nav.certifications')}</a></li>
          <li><a onClick={() => scrollToSection('contact')}>{t('nav.contact')}</a></li>
        </ul>

        <div className="navbar-controls">
          <div className="language-switcher">
            <button
              className={currentLanguage === 'en' ? 'active' : ''}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
            <button
              className={currentLanguage === 'fr' ? 'active' : ''}
              onClick={() => changeLanguage('fr')}
            >
              FR
            </button>
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === 'light' ? t('nav.themeDark') : t('nav.themeLight')
            }
          >
            {theme === 'light' ? (
              <LuMoon className="theme-toggle-icon" aria-hidden />
            ) : (
              <LuSun className="theme-toggle-icon" aria-hidden />
            )}
          </button>
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

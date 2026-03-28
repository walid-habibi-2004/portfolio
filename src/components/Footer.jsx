import { useTranslation } from 'react-i18next'
import {
  LuGithub,
  LuLinkedin,
  LuInstagram,
  LuFacebook,
  LuArrowUp
} from 'react-icons/lu'
import './Footer.css'

const SOCIAL_LINKS = [
  {
    href: 'https://www.instagram.com/walid_hb5/',
    Icon: LuInstagram,
    labelKey: 'footer.social.instagram'
  },
  {
    href: 'https://www.linkedin.com/in/walid-habibi-95b20739a/',
    Icon: LuLinkedin,
    labelKey: 'footer.social.linkedin'
  },
  {
    href: 'https://github.com/walid-habibi-2004',
    Icon: LuGithub,
    labelKey: 'footer.social.github'
  },
  {
    href: 'https://web.facebook.com/walid.habibi.1004/',
    Icon: LuFacebook,
    labelKey: 'footer.social.facebook'
  }
]

const Footer = () => {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-name">{t('hero.name')}</p>
            <p className="footer-role">{t('hero.title')}</p>
            <p className="footer-tagline">{t('footer.tagline')}</p>
          </div>

          <div className="footer-connect">
            <p className="footer-connect-label">{t('footer.connect')}</p>
            <ul className="footer-social" role="list">
              {SOCIAL_LINKS.map(({ href, Icon, labelKey }) => (
                <li key={labelKey}>
                  <a
                    href={href}
                    className="footer-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(labelKey)}
                  >
                    <Icon className="footer-social-icon" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
          >
            <LuArrowUp className="footer-back-top-icon" aria-hidden />
            <span>{t('footer.backToTop')}</span>
          </button>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            {t('footer.copyright', { year })}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

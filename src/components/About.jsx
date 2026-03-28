import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import profileImage from '../images/profile.jpeg'
import './About.css'

const About = () => {
  const { t } = useTranslation()

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('about.title')}
        </motion.h2>
        <div className="about-layout">
          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="about-image-ring">
              <img
                src={profileImage}
                alt="Portrait of Walid Habibi"
                className="about-image"
              />
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="about-description">
              {t('about.description')}
            </p>
            <div className="about-highlights">
              <span>React & TypeScript</span>
              <span>Laravel & REST APIs</span>
              <span>Clean UI & UX</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

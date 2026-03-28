import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useMemo } from 'react'
import './Experience.css'

const Experience = () => {
  const { t } = useTranslation()

  const experiences = useMemo(() => [
    {
      key: 'frontendDeveloper',
      title: t('experience.frontendDeveloper.title'),
      company: t('experience.frontendDeveloper.company'),
      period: t('experience.frontendDeveloper.period'),
      description: t('experience.frontendDeveloper.description')
    },
    {
      key: 'fullStackApp',
      title: t('experience.fullStackApp.title'),
      company: t('experience.fullStackApp.company'),
      period: t('experience.fullStackApp.period'),
      description: t('experience.fullStackApp.description')
    },
    {
      key: 'showcaseWebsite',
      title: t('experience.showcaseWebsite.title'),
      company: t('experience.showcaseWebsite.company'),
      period: t('experience.showcaseWebsite.period'),
      description: t('experience.showcaseWebsite.description')
    },
    {
      key: 'photographer',
      title: t('experience.photographer.title'),
      company: t('experience.photographer.company'),
      period: t('experience.photographer.period'),
      description: t('experience.photographer.description')
    },
    {
      key: 'ambassador',
      title: t('experience.ambassador.title'),
      company: t('experience.ambassador.company'),
      period: t('experience.ambassador.period'),
      description: t('experience.ambassador.description')
    }
  ], [t])

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('experience.title')}
        </motion.h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.key}
              className="experience-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="experience-header">
                <h3 className="experience-title">{exp.title}</h3>
                <span className="experience-period">{exp.period}</span>
              </div>
              <p className="experience-company">{exp.company}</p>
              <p className="experience-description">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

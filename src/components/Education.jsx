import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useMemo } from 'react'
import './Education.css'

const Education = () => {
  const { t } = useTranslation()

  const educationItems = useMemo(() => [
    {
      key: 'bootcamp',
      degree: t('education.bootcamp.degree'),
      school: t('education.bootcamp.school'),
      period: t('education.bootcamp.period')
    },
    {
      key: 'fullStack',
      degree: t('education.fullStack.degree'),
      school: t('education.fullStack.school'),
      period: t('education.fullStack.period')
    },
    {
      key: 'innovation',
      degree: t('education.innovation.degree'),
      school: t('education.innovation.school'),
      period: t('education.innovation.period')
    },
    {
      key: 'baccalaureate',
      degree: t('education.baccalaureate.degree'),
      school: '',
      period: t('education.baccalaureate.period')
    }
  ], [t])

  return (
    <section id="education" className="education">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('education.title')}
        </motion.h2>
        <div className="education-list">
          {educationItems.map((item, index) => (
            <motion.div
              key={item.key}
              className="education-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="education-header">
                <h3 className="education-degree">{item.degree}</h3>
                <span className="education-period">{item.period}</span>
              </div>
              {item.school && <p className="education-school">{item.school}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education

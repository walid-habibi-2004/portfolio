import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { LuAward, LuBadgeCheck } from 'react-icons/lu'
import './Certifications.css'

const Certifications = () => {
  const { t } = useTranslation()

  const certifications = useMemo(() => [
    { key: 'fiit', text: t('certifications.fiit') },
    { key: 'edukathon', text: t('certifications.edukathon') },
    { key: 'hultPrize', text: t('certifications.hultPrize') }
  ], [t])

  const ciscoCerts = useMemo(() => [
    { key: 'hardware', text: t('certifications.cisco.hardware') },
    { key: 'cybersecurity', text: t('certifications.cisco.cybersecurity') },
    { key: 'python', text: t('certifications.cisco.python') }
  ], [t])

  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('certifications.title')}
        </motion.h2>
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.key}
              className="certification-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <LuAward className="cert-icon cert-icon--award" aria-hidden />
              <p>{cert.text}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="cisco-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="cisco-title">{t('certifications.cisco.title')}</h3>
          <div className="cisco-certs">
            {ciscoCerts.map((cert, index) => (
              <motion.div
                key={cert.key}
                className="cisco-cert-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <LuBadgeCheck className="cert-icon cert-icon--badge" aria-hidden />
                <p>{cert.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications

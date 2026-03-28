import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import './Skills.css'

const Skills = () => {
  const { t } = useTranslation()

  const skillCategories = [
    {
      category: 'frontend',
      skills: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React']
    },
    {
      category: 'backend',
      skills: ['PHP', 'Laravel', 'Express']
    },
    {
      category: 'programming',
      skills: ['C', 'Python']
    },
    {
      category: 'other',
      skills: ['API integration', 'Database design', 'Web security', 'Teamwork', 'Time management']
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('skills.title')}
        </motion.h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.category}
              className="skill-category"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h3 className="skill-category-title">
                {t(`skills.${category.category}`)}
              </h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    className="skill-tag"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

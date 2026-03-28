import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import flightThumb from '../images/hojajaalbait.png'
import roboticsThumb from '../images/robotique.png'
import './Projects.css'

const Projects = () => {
  const { t } = useTranslation()

  const projects = [
    {
      key: 'flight',
      image: flightThumb,
      title: t('projects.flight.title'),
      description: t('projects.flight.description'),
      demo: 'https://hojajalbait.com/'
    },
    {
      key: 'robotics',
      image: roboticsThumb,
      title: t('projects.robotics.title'),
      description: t('projects.robotics.description'),
      demo: 'https://roboticsacademy.ps/en/robotics-academy/'
    },
    {
      key: 'leader',
      image: '/projects/leader-showcase.jpg',
      title: t('projects.leader.title'),
      description: t('projects.leader.description'),
      demo: '#'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('projects.title')}
        </motion.h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.key}
              className="project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-actions">
                  <a
                    href={project.demo}
                    className="btn btn-primary project-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('projects.demo')}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects


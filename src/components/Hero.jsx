import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Lottie from 'lottie-react'
import animationData from '../Background looping animation/animations/12345.json'
import techStartupAnimation from '../tech startup/animations/Animation - 1708189428642.json'
import './Hero.css'

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }
}

const visualVariants = {
  hidden: { opacity: 0, scale: 0.85, x: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: 'easeOut'
    }
  }
}

const Hero = () => {
  const { t } = useTranslation()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-lottie" aria-hidden="true">
        <Lottie
          animationData={animationData}
          loop
          className="hero-lottie"
        />
      </div>
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-layout">
            <div className="hero-text">
              <motion.h1
                className="hero-name"
                variants={itemVariants}
              >
                {t('hero.name')}
              </motion.h1>
              <motion.h2
                className="hero-title"
                variants={itemVariants}
              >
                {t('hero.title')}
              </motion.h2>
              <motion.p
                className="hero-intro"
                variants={itemVariants}
              >
                {t('hero.intro')}
              </motion.p>
              <motion.div
                className="hero-buttons"
                variants={itemVariants}
              >
                <motion.button
                  className="btn btn-primary"
                  onClick={() => scrollToSection('projects')}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {t('hero.viewProjects')}
                </motion.button>
                <motion.button
                  className="btn btn-secondary"
                  onClick={() => scrollToSection('contact')}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {t('hero.contactMe')}
                </motion.button>
              </motion.div>
            </div>

            <motion.div
              className="hero-visual"
              variants={visualVariants}
            >
                <div className="hero-avatar" aria-hidden="true">
                  <Lottie
                    animationData={techStartupAnimation}
                    loop
                    className="hero-startup-lottie"
                  />
                </div>
                
              <div className="hero-stack-tags">
                <span>React</span>
                <span>Laravel</span>
                <span>TypeScript</span>
                <span>Tailwind</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

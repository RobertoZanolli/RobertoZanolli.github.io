import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { projects } from '../data/projects';

export function WorkPage() {
  return (
    <Layout title="projects - roberto zanolli">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>work</h1>
        <p>a selection of projects.</p>
      </motion.div>

      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.06 * index,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.external ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {project.linkLabel} →
              </a>
            ) : (
              <Link to={project.href}>{project.linkLabel} →</Link>
            )}
          </motion.div>
        ))}
      </div>
    </Layout>
  );
}

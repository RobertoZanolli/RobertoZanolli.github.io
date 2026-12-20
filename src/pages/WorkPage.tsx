import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { projects } from '../data/projects';

export function WorkPage() {
  return (
    <Layout title="projects - roberto zanolli">
      <h1>work</h1>
      <p>a selection of projects.</p>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.external ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {project.linkLabel}
              </a>
            ) : (
              <Link to={project.href}>{project.linkLabel}</Link>
            )}
          </div>
        ))}
      </div>
    </Layout>
  );
}

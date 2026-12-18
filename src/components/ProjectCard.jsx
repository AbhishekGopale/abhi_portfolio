import { useState } from 'react';
import { ExternalLink, Layers } from 'lucide-react';

export default function ProjectCard({ project }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="card project-card">
      {project.image && !imgError && (
        <div className="project-thumb-wrap">
          <img
            src={project.image}
            alt={project.title}
            className="project-thumb"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </div>
      )}

      <div className="project-body">
        <div className="project-impact">
          <Layers size={14} />
          <span>{project.impact}</span>
        </div>

        <h3 className="card-title">{project.title}</h3>
        <p className="card-desc">{project.description}</p>

        <div className="tag-list">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        {project.githubUrl && (
          <div className="project-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-secondary btn-sm"
            >
              <span>View Source on GitHub</span>
              <ExternalLink size={14} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

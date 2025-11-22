import React from "react";
import ProjectItem from "./ProjectItem";

function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <p className="empty-state">No projects found.</p>;
  }

  return (
    <ul className="project-list">
      {projects.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </ul>
  );
}

export default ProjectList;
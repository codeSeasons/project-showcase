import React from "react";

function ProjectItem({ project }) {
  return (
    <li className="project-item">
      <div className="project-thumb">
      </div>

      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description || "No description provided."}</p>
      </div>
    </li>
  );
}

export default ProjectItem;
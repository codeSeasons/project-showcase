import React, { useState } from "react";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

const initialProjects = [
  { id: 1, title: "Project 1", description: "Description of the project" },
  { id: 2, title: "Project 2", description: "Description of the project" },
  { id: 3, title: "Project 3", description: "Description of the project" },
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  function handleAddProject(newProject) {
    setProjects([...projects, { id: Date.now(), ...newProject }]);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={darkMode ? "app-root dark" : "app-root"}>
      <header className="app-header">
        <h1>Personal Project Showcase App</h1>

        <button
          className="dark-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="main-content">
        <section className="card">
          <h2>Add Project</h2>
          <ProjectForm onAddProject={handleAddProject} />
        </section>

        <section className="card">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
}

export default App;
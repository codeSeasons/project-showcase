import React, { useState, useRef, useEffect } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const titleInputRef = useRef(null);

  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddProject({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle("");
    setDescription("");
    titleInputRef.current.focus();
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Title</span>
          <input
            ref={titleInputRef}
            type="text"
            placeholder="Project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          <span>Description</span>
          <textarea
            placeholder="Description of the project"
            value={description}
            rows={1}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <button type="submit" className="add-btn">Add</button>
      </div>
    </form>
  );
}

export default ProjectForm;
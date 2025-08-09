import { useState } from "react";
import Modal from "../../UI/Modal";
import CreateProjectForm from "./CreateProjectForm";

function ProjectsHeader() {
  const [addProjectOpen, setAddProjectOpen] = useState(false);

  return (
    <div className="flex items-center justify-between mb-8 mt-8">
      <h1 className="font-bold text-seconday-700 text-xl">پروژه های شما</h1>
      <button
        onClick={() => setAddProjectOpen(true)}
        className="btn btn--primary"
      >
        + | اضافه کردن پروژه
      </button>
      <Modal
        open={addProjectOpen}
        onClose={() => setAddProjectOpen(false)}
        title="اضافه کردن پروژه جدید"
      >
        <CreateProjectForm onClose={() => setAddProjectOpen(false)} />
      </Modal>
    </div>
  );
}

export default ProjectsHeader;

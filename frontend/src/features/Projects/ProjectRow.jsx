import { TbPencilMinus } from "react-icons/tb";
import Table from "../../UI/Table";
import toLocalDateShort from "../../utils/toLocalDateShort";
import { toPersianNumbersWithComma } from "../../utils/toPersianNumbers";
import truncateText from "../../utils/truncateText";
import { HiEye, HiOutlineTrash } from "react-icons/hi";
import Modal from "../../UI/Modal";
import { useState } from "react";
import ConfirmDelete from "../../UI/ConfirmDelete";
import useRemoveProject from "./useRemoveProject";
import CreateProjectForm from "./CreateProjectForm";
import ToggleProjectStatus from "./ToggleProjectStatus";
import { Link } from "react-router-dom";

function ProjectRow({ project, index }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { isDeleting, removeProject } = useRemoveProject();
  return (
    <Table.Row>
      <td>{index + 1}</td>
      <td>{truncateText(project.title, 20)}</td>
      <td>{project.category.title}</td>
      <td>{toPersianNumbersWithComma(project.budget)}</td>
      <td>{toLocalDateShort(project.deadline)}</td>
      <td>
        <div className="flex flex-wrap items-center gap-2 max-w-[200px]">
          {project.tags.map((tag) => (
            <span key={tag} className="badge badge--secondary">
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td>{project.freelancer?.name || "-"}</td>
      <td>
        <ToggleProjectStatus project={project} />
      </td>
      <td>
        <div className="flex items-center gap-x-2">
          {/* edit button */}
          <button onClick={() => setIsEditOpen(true)}>
            <TbPencilMinus className="size-5 text-primary-900" />
          </button>
          <Modal
            onClose={() => setIsEditOpen(false)}
            title={`ویرایش ${project.title}`}
            open={isEditOpen}
          >
            <CreateProjectForm
              onClose={() => setIsEditOpen(false)}
              projectToEdit={project}
            />
          </Modal>

          {/* delete button */}
          <button onClick={() => setIsDeleteOpen(true)}>
            <HiOutlineTrash className="size-5 text-error" />
          </button>
          <Modal
            onClose={() => setIsDeleteOpen(false)}
            title={`حذف ${project.title}`}
            open={isDeleteOpen}
          >
            <ConfirmDelete
              onClose={() => setIsDeleteOpen(false)}
              resourceName={project.title}
              onConfirm={() =>
                removeProject(project._id, {
                  onSuccess: () => setIsDeleteOpen(false),
                })
              }
              disabled={isDeleting ? true : false}
            />
          </Modal>
        </div>
      </td>

      {/* proposals */}
      <td>
        <Link className="flex justify-center" to={project._id}>
          <HiEye className="size-5 text-primary-800" />
        </Link>
      </td>
    </Table.Row>
  );
}

export default ProjectRow;

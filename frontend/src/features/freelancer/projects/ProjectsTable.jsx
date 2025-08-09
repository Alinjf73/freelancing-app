import useProjects from "../../../hooks/useProjects";
import Empty from "../../../UI/Empty";
import Loading from "../../../UI/Loading";
import Table from "../../../UI/Table";
import ProjectRow from "./ProjectRow";

function ProjectTable() {
  const { isLoading, projects } = useProjects();

  if (isLoading)
    return (
      <Loading color="rgb(var(--color-primary-900))" width="150" heigth="80" />
    );
  if (!projects.length) return <Empty resourceName="پروژه ای" />;

  return (
    <Table>
      <Table.Header>
        <th>#</th>
        <th>عنوان پروژه</th>
        <th>بودجه</th>
        <th>ددلاین</th>
        <th>وضعیت</th>
        <th>عملیات</th>
      </Table.Header>

      <Table.Body>
        {projects.map((project, index) => (
          <ProjectRow key={project._id} project={project} index={index} />
        ))}
      </Table.Body>
    </Table>
  );
}

export default ProjectTable;

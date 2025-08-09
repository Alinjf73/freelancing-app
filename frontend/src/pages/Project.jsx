import useProject from "../features/project/useProject";
import Loading from "../UI/Loading";
import ProjectHeader from "../features/project/ProjectHeader";
import ProposalsTable from "../features/project/ProposalsTable";

function Project() {
  const { isLoading, project } = useProject();

  if (isLoading) return <Loading color="rgb(var(--color-primary-900))" />;

  return (
    <div>
      <ProjectHeader project={project} />
      <ProposalsTable proposals={project.proposals} />
    </div>
  );
}

export default Project;

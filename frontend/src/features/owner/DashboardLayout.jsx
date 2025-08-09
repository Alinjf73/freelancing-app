import DashboardHeader from "../../UI/DashboardHeader";
import Loading from "../../UI/Loading";
import useOwnerProjects from "../Projects/useOwnerProjects";

import Stats from "./Stats";

function DashboardLayout() {
  const { isLoading, projects } = useOwnerProjects();

  if (isLoading) return <Loading color="rgb(var(--color-primary-900))" />;
  return (
    <div>
      <DashboardHeader />
      <Stats projects={projects} />
    </div>
  );
}

export default DashboardLayout;

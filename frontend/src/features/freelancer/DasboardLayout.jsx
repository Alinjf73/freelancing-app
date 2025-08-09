import Loading from "../../UI/Loading";
import useProposals from "../proposals/useProposals";
import DashboardHeader from "../../UI/DashboardHeader";
import Stats from "./Stats";

function DashboardLayout() {
  const { isLoading, proposals } = useProposals();
  if (isLoading) return <Loading color="rgb(var(--color-primary-900))" />;
  return (
    <div>
      <DashboardHeader />
      <Stats proposals={proposals} />
    </div>
  );
}

export default DashboardLayout;

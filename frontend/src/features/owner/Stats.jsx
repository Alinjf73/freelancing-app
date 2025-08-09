import {
  HiOutlineCollection,
  HiOutlineCurrencyDollar,
  HiOutlineViewGrid,
} from "react-icons/hi";
import Stat from "../../UI/Stat";

function Stats({ projects }) {
  const numOfProjects = projects.length;
  const numOfAcceptedProjects = projects.filter(
    (p) => p.status === "CLOSED"
  ).length;
  const numOfProposals = projects.reduce(
    (acc, curr) => curr.proposals.length + acc,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
      <Stat
        icon={<HiOutlineViewGrid className="size-20" />}
        value={numOfProjects}
        title="پروژه ها"
        color="primary"
      />

      <Stat
        icon={<HiOutlineCurrencyDollar className="size-20" />}
        value={numOfAcceptedProjects}
        title="پروژه های واگذار شده"
        color="green"
      />

      <Stat
        icon={<HiOutlineCollection className="size-20" />}
        value={numOfProposals}
        title="درخواست ها"
        color="yellow"
      />
    </div>
  );
}

export default Stats;

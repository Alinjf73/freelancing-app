import {
  HiOutlineCollection,
  HiOutlineUser,
  HiOutlineViewGrid,
} from "react-icons/hi";
import Stat from "../../UI/Stat";

function Stats({ proposals, projects, users }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
      <Stat
        icon={<HiOutlineUser className="size-20" />}
        value={users}
        title="کاربران"
        color="primary"
      />

      <Stat
        icon={<HiOutlineViewGrid className="size-20" />}
        value={proposals}
        title="درخواست ها"
        color="green"
      />

      <Stat
        icon={<HiOutlineCollection className="size-20" />}
        value={projects}
        title="پروژه ها"
        color="yellow"
      />
    </div>
  );
}

export default Stats;

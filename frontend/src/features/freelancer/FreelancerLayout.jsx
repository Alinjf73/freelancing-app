import { HiCollection, HiHome, HiOutlineViewGrid } from "react-icons/hi";
import AppLayout from "../../UI/AppLayout";
import CustomNavlink from "../../UI/CustomNavlink";
import Sidebar from "../../UI/Sidebar";

function FreelancerLayout() {
  return (
    <AppLayout>
      <Sidebar>
        <CustomNavlink to="dashboard">
          <HiHome size="20" />
          <span>داشبرد</span>
        </CustomNavlink>

        <CustomNavlink to="projects">
          <HiCollection size="20" />
          <span>پروژه ها</span>
        </CustomNavlink>

        <CustomNavlink to="proposals">
          <HiOutlineViewGrid size="20" />
          <span>درخواست ها</span>
        </CustomNavlink>
      </Sidebar>
    </AppLayout>
  );
}

export default FreelancerLayout;

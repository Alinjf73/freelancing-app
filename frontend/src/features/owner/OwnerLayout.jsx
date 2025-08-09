import { HiCollection, HiHome } from "react-icons/hi";
import Sidebar from "../../UI/Sidebar";
import CustomNavlink from "../../UI/CustomNavlink";
import AppLayout from "../../UI/AppLayout";

function OwnerLayout() {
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
      </Sidebar>
    </AppLayout>
  );
}

export default OwnerLayout;

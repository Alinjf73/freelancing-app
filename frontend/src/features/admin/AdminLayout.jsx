import {
  HiCollection,
  HiHome,
  HiOutlineViewGrid,
  HiUser,
} from "react-icons/hi";
import AppLayout from "../../UI/AppLayout";
import CustomNavlink from "../../UI/CustomNavlink";
import Sidebar from "../../UI/Sidebar";

function AdminLayout() {
  return (
    <AppLayout>
      <Sidebar>
        <CustomNavlink to="dashboard">
          <HiHome size="20" />
          <span>داشبرد</span>
        </CustomNavlink>

        <CustomNavlink to="users">
          <HiUser size="20" />
          <span>کاربران</span>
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

export default AdminLayout;

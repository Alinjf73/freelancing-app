import { NavLink } from "react-router-dom";
import useUser from "../features/Authentication/useUser";
import Loading from "../UI/Loading";

function Home() {
  const { user, isLoading } = useUser();
  if (isLoading) return <Loading />;

  const role = user?.role?.toLowerCase() ?? "";

  return (
    <div className="h-screen bg-gradient-to-br from-secondary-50 to-secondary-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-secondary-700 mb-4">
          برنامه فریلنسری
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          برنامه‌ای برای ثبت پروژه و مدیریت پروپوزال‌ها
        </p>
        <NavLink
          to={`${role}/dashboard`}
          className="inline-block px-6 py-3 bg-primary-600 text-white font-medium rounded-lg shadow hover:bg-secondary-700 transition-colors"
        >
          ورود به پنل
        </NavLink>
      </div>
    </div>
  );
}

export default Home;

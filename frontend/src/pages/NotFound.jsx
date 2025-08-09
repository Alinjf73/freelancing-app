import { HiArrowRight } from "react-icons/hi";
import useMoveBack from "../hooks/useMoveBack";

function NotFound() {
  const moveBack = useMoveBack();

  return (
    <div className="container mx-auto xl:max-w-screen-xl pt-10">
      <h1 className="text-xl font-bold text-seconday-700 mb-8">
        صفحه ای که دنبالش بودید پیدا نشد!
      </h1>
      <button onClick={moveBack} className="flex items-center gap-x-2">
        <HiArrowRight className="size-6 text-primary-900" />
        <span>برگشت</span>
      </button>
    </div>
  );
}

export default NotFound;

import { HiArrowLeftOnRectangle } from "react-icons/hi2";
import useLogOut from "./useLogOut";
import Loading from "../../UI/Loading";

function LogOut() {
  const { isPending, logOut } = useLogOut();
  return isPending ? (
    <Loading color="rgb(var(--color-primary-900)" width="40" />
  ) : (
    <button onClick={logOut}>
      {" "}
      <HiArrowLeftOnRectangle className="size-6 text-seconday-500 hover:text-error" />
    </button>
  );

  <button></button>;
}

export default LogOut;

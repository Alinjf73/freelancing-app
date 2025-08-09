import Loading from "../../UI/Loading";
import Toggle from "../../UI/Toggle";
import useToggleProjectStatus from "./useToggleProjectStatus";

function ToggleProjectStatus({ project }) {
  const enabled = project.status === "OPEN" ? true : false;

  const { isUpdating, toggleProjectStatus } = useToggleProjectStatus();

  const toggleHandler = () => {
    const status = project.status === "OPEN" ? "CLOSED" : "OPEN";
    toggleProjectStatus({
      id: project._id,
      data: { status },
    });
  };

  return (
    <div className="w-[5rem]">
      {isUpdating ? (
        <Loading />
      ) : (
        <Toggle
          label={project.status === "OPEN" ? "باز" : "بسته"}
          onChange={toggleHandler}
          enabled={enabled}
        />
      )}
    </div>
  );
}

export default ToggleProjectStatus;

import { useQueryClient } from "@tanstack/react-query";
import RHFSelect from "../../../UI/RHFSelect";
import Loading from "../../../UI/Loading";
import useChangeUserStatus from "./useChangeUserStatus";
import { useForm } from "react-hook-form";

const options = [
  {
    label: "رد شده",
    value: 0,
  },
  {
    label: "در انتظار تایید",
    value: 1,
  },
  {
    label: "تایید شده",
    value: 2,
  },
];
function ChangeUserStatus({ userId, onClose }) {
  const { register, handleSubmit } = useForm();
  const { isUpdating, ChangeUserStatus } = useChangeUserStatus();
  const queryClient = useQueryClient();

  const onSubmit = (data) => {
    ChangeUserStatus(
      { userId, data },
      {
        onSuccess: () => {
          onClose();
          queryClient.invalidateQueries({ queryKey: ["users"] });
        },
      }
    );
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <RHFSelect
          name="status"
          label={"تغییر وضعیت"}
          register={register}
          required
          options={options}
        />
        <div className="mt-8">
          <button className="btn btn--primary w-full" type="submit">
            {isUpdating ? <Loading /> : "تایید"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChangeUserStatus;

import TextField from "../../UI/TextField";
import { useMutation } from "@tanstack/react-query";
import { completeProfile } from "../../services/authService";
import toast from "react-hot-toast";
import Loading from "../../UI/Loading";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import RadioInputGroup from "../../UI/RadioInputGroup";

function CompleteProfileForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const { isPending, mutateAsync } = useMutation({
    mutationFn: completeProfile,
  });

  const onSubmit = async (data) => {
    try {
      const { user, message } = await mutateAsync(data);
      toast.success(message);
      if (user.status !== 2) {
        navigate("/");
        toast("پروفایل شما در انتظار تایید است", {
          icon: "📝",
        });
        return;
      }
      if (user.role === "OWNER") return navigate("/owner");
      if (user.role === "FREELANCER") return navigate("/freelancer");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <form
      className="w-full sm:max-w-md space-y-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <TextField
        name={"name"}
        label={"نام و نام خانوادگی:"}
        type={"text"}
        register={register}
        required
        validationSchema={{
          required: "نام و نام خانوادگی ضروری است",
        }}
        errors={errors}
      />
      <TextField
        name={"email"}
        label={"ایمیل:"}
        type={"email"}
        register={register}
        required
        validationSchema={{
          required: "ایمیل ضروری است",
        }}
        errors={errors}
      />

      <RadioInputGroup
        errors={errors}
        register={register}
        watch={watch}
        configs={{
          name: "role",
          validationSchema: {
            required: "انتخاب نقش ضروری است",
          },
          options: [
            {
              label: "کارفرما",
              value: "OWNER",
            },
            {
              label: "فریلنسر",
              value: "FREELANCER",
            },
          ],
        }}
      />

      <button type="submit" className="btn btn--primary w-full">
        {isPending ? <Loading /> : "تایید"}
      </button>
    </form>
  );
}

export default CompleteProfileForm;

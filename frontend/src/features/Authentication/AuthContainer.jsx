import { useEffect, useState } from "react";
import SendOTPForm from "./SendOTPForm";
import CheckOTPForm from "./CheckOTPForm";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getOTP } from "../../services/authService";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import useUser from "./useUser";

function AuthContainer() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [step, setStep] = useState(1);

  const {
    handleSubmit,
    register,
    getValues,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const {
    isPending: isSendingOtp,
    mutateAsync,
    data: otpResponse,
  } = useMutation({
    mutationFn: getOTP,
  });

  const sendOTPHandler = async (data) => {
    try {
      const { message } = await mutateAsync(data);
      setStep(2);
      toast.success(message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <SendOTPForm
            setStep={setStep}
            onSubmit={handleSubmit(sendOTPHandler)}
            isSendingOtp={isSendingOtp}
            register={register}
            errors={errors}
          />
        );
      case 2:
        return (
          <CheckOTPForm
            phoneNumber={getValues("phoneNumber")}
            onBack={() => setStep((s) => s - 1)}
            onReSendOtp={sendOTPHandler}
            otpResponse={otpResponse}
            isSendingOtp={isSendingOtp}
          />
        );
      default:
        return null;
    }
  };

  return <div className="w-full sm:max-w-md">{renderStep()}</div>;
}

export default AuthContainer;

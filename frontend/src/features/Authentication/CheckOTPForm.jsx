import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import OTPInput from "react-otp-input";
import { checkOTP } from "../../services/authService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { CiEdit } from "react-icons/ci";
import Loading from "../../UI/Loading";
const RESEND_TIME = 90;

function CheckOTPForm({
  phoneNumber,
  onBack,
  onReSendOtp,
  otpResponse,
  isSendingOtp,
}) {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const [time, setTime] = useState(RESEND_TIME);
  const ref = useRef();
  const { isPending, mutateAsync } = useMutation({
    mutationFn: checkOTP,
  });

  useEffect(() => {
    const timer = time > 0 && setInterval(() => setTime((t) => t - 1), 1000);

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [time]);

  useEffect(() => {
    if (otp.length === 6) {
      checkOTPHandler({ preventDefault: () => {} });
    }
  }, [otp]);

  const checkOTPHandler = async (e) => {
    e.preventDefault();
    try {
      const { user, message } = await mutateAsync({ phoneNumber, otp });
      toast.success(message);
      if (!user.isActive) return navigate("/complete-profile");
      if (user.status !== 2) {
        navigate("/");
        toast("پروفایل شما در انتظار تایید است", {
          icon: "📝",
        });
        return;
      }
      if (user.role === "OWNER") return navigate("/owner");
      if (user.role === "FREELANCER") return navigate("/freelancer");
      if (user.role === "ADMIN") return navigate("/admin");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const handleResendOtp = () => {
    onReSendOtp({ preventDefault: () => {} });
    setTime(RESEND_TIME);
  };

  return (
    <div>
      {/* back button */}
      <button>
        <HiArrowRight onClick={onBack} className="h-6 w-6 text-seconday-500" />
      </button>
      {/* edit number */}
      {otpResponse && (
        <p className="flex items-center gap-x-2 my-4">
          <span>{otpResponse?.message}</span>
          <button onClick={onBack}>
            <CiEdit className="w-6 h-6 text-primary-900" />
          </button>
        </p>
      )}
      {/* resend code */}
      <div className="mb-4 text-seconday-500">
        {isSendingOtp ? (
          <button className="cursor-wait">
            <Loading
              width="37"
              heigth="20"
              color="rgb(var(--color-primary-900))"
            />
          </button>
        ) : time > 0 ? (
          <p>{time} ثانیه تا ارسال مجدد کد</p>
        ) : (
          <button onClick={handleResendOtp}>ارسال مجدد کد</button>
        )}
      </div>
      {/* check otp */}
      <form className="space-y-6" ref={ref} onSubmit={checkOTPHandler}>
        <p className="font-bold text-seconday-800">کد تایید را وارد کنید</p>
        <OTPInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span>-</span>}
          renderInput={(props) => <input type="number" {...props} />}
          containerStyle="flex flex-row-reverse gap-x-2 justify-center"
          inputStyle={{
            width: "2.5rem",
            padding: "0.5rem 0.2rem",
            border: "1px solid rgb(var(--color-primary-300))",
            borderRadius: "0.5rem",
          }}
        />
        <button type="submit" className="btn btn--primary w-full">
          {isPending ? <Loading /> : "تایید"}
        </button>
      </form>
    </div>
  );
}

export default CheckOTPForm;

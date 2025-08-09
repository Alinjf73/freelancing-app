import { useEffect, useState } from "react";
import TextField from "../../UI/TextField";
import Loading from "../../UI/Loading";

function SendOTPForm({ isSendingOtp, onSubmit, register, errors }) {
  const [disabled, setDisabled] = useState(true);

  return (
    <div>
      <form className="space-y-6" onSubmit={onSubmit}>
        <TextField
          name={"phoneNumber"}
          label={"شماره موبایل:"}
          register={register}
          validationSchema={{
            required: "شماره موبایل را وارد کنید",
            minLength: {
              value: 11,
              message: "طول شماره موبایل حداقل 11 کاراکتر میباشد",
            },
            maxLength: {
              value: 11,
              message: "طول شماره موبایل حداکثر 11 کاراکتر میباشد",
            },
          }}
          errors={errors}
        />
        <button type="submit" className={"btn btn--primary w-full"}>
          {isSendingOtp ? <Loading /> : "ارسال کد تایید"}
        </button>
      </form>
    </div>
  );
}

export default SendOTPForm;

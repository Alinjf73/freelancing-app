function RadioInput({ label, name, value, register, validationSchema, watch }) {
  return (
    <div className="flex items-center gap-x-2">
      <input
        className="cursor-pointer size-4 form-radio text-primary-900 ring-primary-900"
        type="radio"
        name={name}
        id={value}
        value={value}
        {...register(name, validationSchema)}
        checked={watch(name) === value}
      />
      <label htmlFor={value}>{label}</label>
    </div>
  );
}

export default RadioInput;

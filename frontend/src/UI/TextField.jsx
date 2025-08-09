function TextField({
  label,
  name,
  register,
  validationSchema,
  type = "number",
  required,
  errors,
}) {
  return (
    <div>
      <label className="mb-2 block text-seconday-700" htmlFor={name}>
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        className="textField__input"
        {...register(name, validationSchema)}
        type={type}
        id={name}
        name={name}
        autoComplete="off"
      />
      {errors && errors[name] && (
        <span className="block text-error text-sm mt-2">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
}

export default TextField;

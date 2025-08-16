import "./Input.scss";

const Input = ({
  type = "text",
  value,
  onChange,
  placeholder = "",
  className = "",
  ...props
}) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`input ${className}`}
    {...props}
  />
);

export default Input;

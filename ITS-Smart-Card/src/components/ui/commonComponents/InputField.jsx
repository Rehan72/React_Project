import { useState } from "react";
import { cn } from "../../lib/utils";

const FloatingLabelInput = ({
  id,
  label,
  type = "text",
  required,
  value,
  name,
  onChange,
  className,
  disabled,
}) => {
  const [focused, setFocused] = useState(false);
  const hasValue = Boolean(value);

  return (
    <div className="relative w-full">
      <input
        id={id}
        type={type}
        required={required}
        name={name}
        value={value || ""} // Default to an empty string if value is undefined
        onChange={onChange || (() => {})}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "peer w-full border-0 border-b-2 bg-transparent px-0 pt-3 text-black dark:text-white border-black dark:border-white focus:border-black dark:focus:border-white focus:outline-none focus:ring-0",
          className
        )}
      />
      <label
        htmlFor={id}
        className={cn(
          "absolute left-0 top-1/2 transform -translate-y-1/2 text-black dark:text-white text-sm transition-all",
          "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-black dark:peer-placeholder-shown:text-white",
          "peer-focus:top-1 peer-focus:text-xs peer-focus:text-black dark:peer-focus:text-white",
          hasValue || focused ? "top-1 text-xs" : "top-1/2 text-base"
        )}
      >
        {label} {required && <span className="text-red-600">*</span>}
      </label>
    </div>
  );
};

export default FloatingLabelInput;

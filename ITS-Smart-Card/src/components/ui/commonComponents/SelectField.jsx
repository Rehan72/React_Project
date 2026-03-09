import React from "react";
import { cn } from "../../lib/utils";

export const SelectField = React.forwardRef(
  (
    {
      id,
      name,
      value,
      onChange,
      label,
      disabled,
      required = false,
      className = "",
      options = [],
    },
    ref // Accept the ref here
  ) => {
   
   
    return (
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value ?? ''} // Controlled by the parent component
          onChange={onChange}
          required={required}
          disabled={disabled}
          ref={ref}
          className={cn(
            "peer w-full border-0 border-b-2 border-black bg-transparent px-0 pt-3 pb-1 text-sm text-black",
            "focus:border-black focus:outline-none focus:ring-0",
            disabled && "text-black border-black text-sm cursor-not-allowed", // Disabled styles
            className
          )}
        >
          <option disabled value="">
            
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label
          htmlFor={id}
          className={cn(
            "absolute left-0 top-1/2 transform -translate-y-1/2 text-black text-sm transition-all",
            "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-black",
            "peer-focus:top-1 peer-focus:text-xs peer-focus:text-black",
            "peer-valid:top-1 peer-valid:text-xs peer-valid:text-black",
            disabled && "top-1 text-xs text-black" // Handle disabled state
          )}
        >
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      </div>
    );
  }
);

SelectField.displayName = "SelectField";

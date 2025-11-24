import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-mac-black mb-1.5 dark:text-mac-light">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-2 text-base border rounded-md
            bg-white text-mac-black
            border-mac-gray-light
            placeholder-mac-gray-dark
            focus:outline-none focus:ring-2 focus:ring-mac-blue focus:border-transparent
            transition-colors
            disabled:bg-mac-light disabled:cursor-not-allowed disabled:opacity-50
            dark:bg-mac-black dark:text-mac-light dark:border-mac-gray-dark
            ${error ? "border-mac-red focus:ring-mac-red" : ""}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-sm text-mac-red mt-1">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-mac-gray-dark mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

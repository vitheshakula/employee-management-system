import React from "react";

/**
 * Input Component
 * Strict design system with accessibility focus
 *
 * - Label: text-sm font-medium text-neutral-50
 * - Border: neutral-700
 * - Focus ring: neutral-50 with offset
 * - Error state: red-900/30 border with text-red-300
 */
const Input = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  className = "",
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-neutral-50 mb-2"
        >
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full px-4 py-2.5
          bg-neutral-900 text-neutral-50
          border rounded-xl
          transition-colors duration-200
          placeholder:text-neutral-400
          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 focus:ring-neutral-50 focus:border-neutral-700
          disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-800
          ${
            error
              ? "border-red-900/50 focus:ring-red-500/50 focus:border-red-900"
              : "border-neutral-700 hover:border-neutral-600"
          }
          ${className}
        `.trim()}
        aria-invalid={error ? "true" : "false"}
        {...props}
      />

      {error && (
        <p className="mt-2 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
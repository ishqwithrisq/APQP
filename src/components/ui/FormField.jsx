import React, { useState } from "react";

export default function FormField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  options,
  min,
  max,
  step,
  maxLength = 120,
  helpText,
  disabled = false,
}) {
  const [touched, setTouched] = useState(false);
  const isNumber = type === "number";
  const error =
    required && !String(value ?? "").trim()
      ? `${label} is required`
      : isNumber &&
          value !== "" &&
          (!Number.isFinite(Number(value)) ||
            (min !== undefined && Number(value) < min) ||
            (max !== undefined && Number(value) > max))
        ? `${label} must be between ${min ?? "the minimum"} and ${max ?? "the maximum"}`
        : type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Enter a valid email address"
          : null;
  const handleChange = (event) => {
    let next = event.target.value;
    if (isNumber) {
      const pattern = step === "1" ? /^\d*$/ : /^\d*(\.\d*)?$/;
      if (!pattern.test(next)) return;
    }
    const invalid =
      isNumber &&
      next !== "" &&
      ((min !== undefined && Number(next) < min) ||
        (max !== undefined && Number(next) > max));
    event.target.setCustomValidity(
      invalid
        ? `${label} must be between ${min ?? "the minimum"} and ${max ?? "the maximum"}`
        : "",
    );
    onChange(next);
  };
  return (
    <label className={`form-field ${touched && error ? "has-error" : ""}`}>
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      {options ? (
        <select
          value={value ?? ""}
          onBlur={() => setTouched(true)}
          disabled={disabled}
          onChange={handleChange}
          required={required}
        >
          <option value="" disabled>
            Select {label.toLowerCase()}
          </option>
          {options.map((option) => (
            <option key={option.value ?? option} value={option.value ?? option}>
              {option.label ?? option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={isNumber ? "text" : type}
          inputMode={
            isNumber ? (step === "1" ? "numeric" : "decimal") : undefined
          }
          pattern={
            isNumber
              ? step === "1"
                ? "[0-9]*"
                : "[0-9]*([.][0-9]*)?"
              : required && type !== "date" && type !== "email"
                ? ".*\\S.*"
                : undefined
          }
          min={min}
          max={max}
          step={step}
          maxLength={maxLength}
          value={value ?? ""}
          placeholder={placeholder || ""}
          required={required}
          disabled={disabled}
          onBlur={() => setTouched(true)}
          onChange={handleChange}
        />
      )}
      {touched && error && <small className="field-error">{error}</small>}
      {!error && helpText && <small className="field-help">{helpText}</small>}
    </label>
  );
}

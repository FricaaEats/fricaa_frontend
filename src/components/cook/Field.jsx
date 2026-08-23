import { cloneElement } from "react";

// Label + control wrapper used across the cook signup steps.
export function Field({ label, htmlFor, error, children }) {
  const styledChild = error
    ? cloneElement(children, {
        className: [children.props.className, "field-input-error"].filter(Boolean).join(" "),
        "aria-invalid": true,
        "aria-describedby": `${htmlFor}-error`,
      })
    : children;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      {styledChild}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs font-body text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

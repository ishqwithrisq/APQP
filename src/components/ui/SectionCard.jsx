import React from "react";
export default function SectionCard({
  title,
  description,
  children,
  className = "",
}) {
  return (
    <section className={`section-card ${className}`}>
      {(title || description) && (
        <div className="section-card-heading">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}

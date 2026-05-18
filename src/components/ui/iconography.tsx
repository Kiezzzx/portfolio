import React from "react";

type IconProps = {
  className?: string;
};

const baseIconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const SocialWireIcon = ({ label, className = "w-5 h-5" }: { label: string } & IconProps) => {
  const key = label.toLowerCase();

  if (key.includes("linkedin")) {
    return (
      <svg className={className} {...baseIconProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8" cy="9" r="1" />
        <path d="M8 12v6" />
        <path d="M12 18v-3.5a2.5 2.5 0 0 1 5 0V18" />
        <path d="M12 14h0.01" />
      </svg>
    );
  }

  if (key.includes("github")) {
    return (
      <svg className={className} {...baseIconProps}>
        <path d="M9 18c-4-1.2-5-3.3-5-6a6 6 0 0 1 12 0c0 2.7-1 4.8-5 6" />
        <path d="M9 18v-3.5" />
        <path d="M15 18v-3.5" />
        <path d="M8 14c-1 0-1.5-.5-2-1.5" />
        <path d="M16 14c1 0 1.5-.5 2-1.5" />
      </svg>
    );
  }

  // if (key.includes("instagram")) {
  //   return (
  //     <svg className={className} {...baseIconProps}>
  //       <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
  //       <circle cx="12" cy="12" r="3.5" />
  //       <circle cx="17" cy="7" r="0.8" />
  //     </svg>
  //   );
  // }

  if (key.includes("email") || key.includes("gmail")) {
    return (
      <svg className={className} {...baseIconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }

  if (key.includes("portfolio") || key.includes("website")) {
    return (
      <svg className={className} {...baseIconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18" />
        <path d="M12 3a14 14 0 0 0 0 18" />
      </svg>
    );
  }

  return (
    <svg className={className} {...baseIconProps}>
      <path d="M10 14l10-10" />
      <path d="M14 4h6v6" />
      <path d="M20 14v5a1 1 0 0 1-1 1h-14a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1h5" />
    </svg>
  );
};

export const TechWireIcon = ({ tech, className = "w-6 h-6" }: { tech: string } & IconProps) => {
  const key = tech.toLowerCase();

  if (key.includes("python") || key.includes("javascript") || key.includes("react") || key.includes("next")) {
    return (
      <svg className={className} {...baseIconProps}>
        <path d="M8 8l-4 4 4 4" />
        <path d="M16 8l4 4-4 4" />
        <path d="M14 5l-4 14" />
      </svg>
    );
  }


  if (key.includes("docker")) {
    return (
      <svg className={className} {...baseIconProps}>
        <rect x="3" y="10" width="4" height="4" rx="1" />
        <rect x="8" y="10" width="4" height="4" rx="1" />
        <rect x="13" y="10" width="4" height="4" rx="1" />
        <path d="M3 16h13a4 4 0 0 0 4-4" />
      </svg>
    );
  }

  if (key.includes("aws") || key.includes("heroku")) {
    return (
      <svg className={className} {...baseIconProps}>
        <path d="M7 18h9a4 4 0 0 0 0-8 5 5 0 0 0-9.5-1.5A4 4 0 0 0 7 18z" />
      </svg>
    );
  }

  if (key.includes("github") || key.includes("git")) {
    return (
      <svg className={className} {...baseIconProps}>
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="12" r="2" />
        <circle cx="6" cy="18" r="2" />
        <path d="M8 7.5l8 3" />
        <path d="M8 16.5l8-3" />
      </svg>
    );
  }

  return (
    <svg className={className} {...baseIconProps}>
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.9 4.9l2.8 2.8" />
      <path d="M16.3 16.3l2.8 2.8" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.9 19.1l2.8-2.8" />
      <path d="M16.3 7.7l2.8-2.8" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
};

import type { ButtonHTMLAttributes, ReactNode } from "react";

type GhostButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  children: ReactNode;
};

export default function GhostButton({
  children,
  className = "",
  type = "button",
  ...props
}: GhostButtonProps) {
  return (
    <button
      type={type}
      className={`ghost-button ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

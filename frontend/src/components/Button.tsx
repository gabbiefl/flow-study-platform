import type { ReactNode } from "react";

type ButtonProps = {
  variant?: "primary" | "soft";
  children: ReactNode;
};

const styles = {
  primary: "bg-accent text-white h-11",
  soft: "bg-accent-band text-accent h-9",
};

const base =
  "rounded-full px-5 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent hover:opacity-90";

const Button = ({ variant = "primary", children }: ButtonProps) => {
  return (
    <button type="button" className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
};

export default Button;

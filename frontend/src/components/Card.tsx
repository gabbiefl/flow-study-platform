import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

const Card = ({ children }: CardProps) => {
  return (
    <div className="bg-surface border border-stroke rounded-(--corner-lg) p-5">
      {children}
    </div>
  );
};

export default Card;

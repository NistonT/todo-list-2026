import { LucideIcon } from "lucide-react";
import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { Link } from "react-router";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: LucideIcon;
  classNameButton?: string;
  children: ReactNode;
  to: string;
};

export const LinkIcon = forwardRef<HTMLButtonElement, Props>(({ icon: Icon, className, classNameButton, children, to, ...props }, ref) => {
  return (
    <Link
      className={`flex gap-2 px-5 py-2.5 rounded-lg font-medium
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors items-center ${className}`}
      to={to}
    >
      {Icon && <Icon />}
      <button ref={ref} className={` ${classNameButton}`} {...props}>
        {children}
      </button>
    </Link>
  );
});

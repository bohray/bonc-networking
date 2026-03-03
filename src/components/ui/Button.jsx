import { cn } from "../../lib/utils";

export const Button = ({ className, children, ...props }) => {
  return (
    <button
      className={cn(
        "cursor-pointer active:scale-95 transition-all duration-300 ease-in-out",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

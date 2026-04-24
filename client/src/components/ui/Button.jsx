import { classNames } from "../../lib/utils";

export function Button({ children, className, variant = "primary", ...props }) {
  const variants = {
    primary: "bg-ink text-white shadow-soft hover:bg-slate-900",
    secondary: "bg-white/80 text-ink ring-1 ring-slate-200 hover:bg-white",
    ghost: "bg-transparent text-slate-600 hover:bg-white/70"
  };

  return (
    <button
      className={classNames(
        "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

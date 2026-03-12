import { Link } from "react-router-dom";

export default function ActionPill({
  children,
  to,
  outlined = false,
  dark = false,
  blue = false,
  className = "",
}) {
  const baseClassName = `inline-flex h-[56px] items-center justify-center rounded-[28px] px-10 font-sans text-[16px] leading-none transition-[color,border-color,background-color,opacity] duration-200 ease-[ease] ${
    outlined
      ? "border border-ink bg-transparent font-medium text-ink"
      : dark
        ? "bg-brown font-normal text-white"
        : blue
          ? "bg-cardBlue font-normal text-white"
          : "bg-transparent font-normal text-ink"
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={baseClassName}>
      {children}
    </button>
  );
}

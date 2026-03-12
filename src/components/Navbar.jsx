import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkClassName = ({ isActive }) =>
    `relative inline-flex pb-1 transition-opacity duration-200 ease-[ease] ${
      isActive ? "opacity-100 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-ink" : "opacity-90 hover:opacity-100"
    }`;

  return (
    <header className="sticky top-0 z-20 bg-white">
      <div className="mx-auto hidden h-[86px] w-full max-w-[1240px] items-center justify-between px-4 md:flex">
        <Link to="/" className="block">
          <Logo className="h-[25.6px] w-[170px]" />
        </Link>
        <nav>
          <ul className="flex items-center gap-8 font-sans text-[16px] font-normal leading-[24px] text-ink">
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink to={item.href} end={item.href === "/"} className={linkClassName}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex h-[74px] w-full max-w-[390px] items-center justify-between px-4 md:hidden">
        <Link to="/" className="block">
          <Logo className="h-[25.6px] w-[170px]" />
        </Link>
        <button
          type="button"
          aria-label="Menu"
          className="flex h-6 w-6 flex-col items-center justify-center gap-[5px]"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="block h-0.5 w-5 bg-ink" />
          <span className="block h-0.5 w-5 bg-ink" />
          <span className="block h-0.5 w-5 bg-ink" />
        </button>
      </div>
      {open ? (
        <div className="border-t border-black/5 bg-white px-4 pb-6 pt-4 md:hidden">
          <nav className="mx-auto max-w-[328px]">
            <ul className="flex flex-col items-end gap-5 font-sans text-[16px] font-normal text-ink">
              {navItems.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    className={({ isActive }) =>
                      isActive ? "border-b border-ink pb-1" : "pb-1"
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

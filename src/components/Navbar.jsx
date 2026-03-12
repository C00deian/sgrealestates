import { useState } from "react";
import Logo from "./Logo";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white">
      <div className="mx-auto hidden h-[86px] w-full max-w-[1240px] items-center justify-between px-4 md:flex">
        <a href="#home" className="block">
          <Logo className="h-[25.6px] w-[170px]" />
        </a>
        <nav>
          <ul className="flex items-center gap-8 font-nav text-[16px] font-normal leading-normal text-ink">
            {navItems.map((item) => (
              <li key={item.label}>
                <a href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex h-[74px] w-full max-w-[390px] items-center justify-between px-4 md:hidden">
        <a href="#home" className="block">
          <Logo className="h-[25.6px] w-[170px]" />
        </a>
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
            <ul className="flex flex-col items-end gap-5 font-nav text-[16px] font-normal text-ink">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

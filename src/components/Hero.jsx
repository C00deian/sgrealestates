import Reveal from "./Reveal";
import { Link } from "react-router-dom";

function PrimaryButton({ href, children, outlined = false }) {
  return (
    <Link
      to={href}
      className={`flex h-[56px] items-center justify-center rounded-[28px] font-sans text-[16px] font-medium text-white transition-[color,border-color,background-color] duration-200 ease-[ease] ${
        outlined ? "border border-white bg-transparent" : "bg-transparent"
      }`}
    >
      {children}
    </Link>
  );
}

export default function Hero() {
  return (
    <section id="home" className="bg-brown">
      <div className="relative mx-auto hidden h-[641px] w-full max-w-[1224px] md:block">
        <Reveal className="absolute left-[258px] top-[160px] w-[709px]">
          <h1 className="text-center font-sans text-[64px] font-semibold leading-[83.2px] text-white">
            Your Trusted Real Estate Agency
          </h1>
        </Reveal>
        <Reveal className="absolute left-[361px] top-[344px] w-[503px]">
          <p className="text-center font-sans text-[16px] font-normal leading-[24px] text-white">
            Expertise in Property Sales and Purchases for Your Dream Home.
          </p>
        </Reveal>
        <Reveal className="absolute left-[412px] top-[424px] w-[194px]">
          <PrimaryButton href="/contact" outlined>
            Contact
          </PrimaryButton>
        </Reveal>
        <Reveal className="absolute left-[618px] top-[424px] w-[194px]">
          <PrimaryButton href="/properties">Explore</PrimaryButton>
        </Reveal>
      </div>
      <div className="relative mx-auto h-[610px] w-[328px] md:hidden">
        <Reveal className="absolute left-0 top-[120px] w-[328px]">
          <h1 className="text-center font-sans text-[40px] font-semibold leading-[52px] text-white">
            Your Trusted Real Estate Agency
          </h1>
        </Reveal>
        <Reveal className="absolute left-0 top-[288px] w-[328px]">
          <p className="text-center font-sans text-[16px] font-normal leading-[24px] text-white">
            Expertise in Property Sales and Purchases for Your Dream Home.
          </p>
        </Reveal>
        <Reveal className="absolute left-[82px] top-[384px] w-[164px]">
          <PrimaryButton href="/contact" outlined>
            Contact
          </PrimaryButton>
        </Reveal>
        <Reveal className="absolute left-[82px] top-[448px] w-[164px]">
          <PrimaryButton href="/properties">Explore</PrimaryButton>
        </Reveal>
      </div>
    </section>
  );
}

import Reveal from "./Reveal";
import { Link } from "react-router-dom";
import { listings } from "../data/siteData";

function ListingButton({ children }) {
  return (
    <Link
      to="/contact"
      className="flex h-[48px] w-[160px] items-center justify-center rounded-[28px] bg-cardBlue font-sans text-[16px] font-medium text-white transition-[color,border-color,background-color] duration-200 ease-[ease]"
    >
      {children}
    </Link>
  );
}

function ListingCard({ item, mobile = false }) {
  return (
    <div className={mobile ? "w-[328px]" : "w-[400px]"}>
      <img
        src={item.image}
        alt=""
        className={`${mobile ? "h-[320px] w-[328px]" : "h-[304px] w-[400px]"} object-cover rounded-xl`}
      />
      <div className={`${mobile ? "pt-[64px]" : "pt-[32px]"} ${mobile ? "" : "w-[357px]"}`}>
        <h6 className="font-sans text-[18px] font-semibold leading-[23.4px] text-[#1a1a1c]">
          {item.title}
        </h6>
        <p className="mt-[15px] font-sans text-[16px] font-normal leading-[24px] text-copy">
          {item.description}
        </p>
        <p className="mt-2 font-sans text-[18px] font-semibold leading-[27px] text-[#1a1a1c]">
          {item.price}
        </p>
        <div className={mobile ? "mt-[19px]" : "mt-[29px]"}>
          <ListingButton>{item.cta}</ListingButton>
        </div>
      </div>
    </div>
  );
}

export default function ListingsSection() {
  return (
    <section id="properties" className="bg-white">
      <div className="mx-auto hidden h-[1296px] w-full max-w-[1224px] md:block">
        <div className="grid grid-cols-3 gap-x-3 gap-y-[123px] pt-[140px]">
          {listings.map((item, index) => (
            <Reveal key={item.title} className={index > 2 ? "delay-150" : ""}>
              <ListingCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
      <div className="mx-auto w-[328px] pb-[80px] pt-[104px] md:hidden">
        <div className="space-y-[61px]">
          {listings.map((item) => (
            <Reveal key={item.title}>
              <ListingCard item={item} mobile />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

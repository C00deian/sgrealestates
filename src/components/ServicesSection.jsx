import Reveal from "./Reveal";
import { services } from "../data/siteData";

function ServiceCard({ service }) {
  return (
    <div className="flex flex-col items-center">
      <img
        src={service.image}
        alt=""
        className="h-[200px] w-full rounded-[24px] object-cover sm:h-[260px] md:h-[304px]"
      />
      <div className="relative z-10 -mt-[64px] w-[86%] bg-white px-6 pb-10 pt-9 text-center shadow-none sm:-mt-[72px] sm:w-[84%] sm:px-8 md:pb-12 md:pt-10">
        <h6 className="font-sans text-[18px] font-semibold leading-[23.4px] text-ink md:text-[20px]">
          {service.title}
        </h6>
        <p className="mx-auto mt-3 max-w-[28ch] font-sans text-[16px] leading-[24px] text-copy md:max-w-[45ch]">
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="mt-20 border-y border-[#ececec] bg-sectionGray px-5 py-14 sm:px-8 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1260px]">
        <Reveal className="mx-auto max-w-[900px]">
          <h3 className="text-center font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20] md:text-[48px] md:leading-[62.4px]">
            Real Estate Services
          </h3>
        </Reveal>
        <Reveal className="mx-auto mt-5 max-w-[670px] md:mt-6">
          <p className="text-center font-sans text-[16px] leading-[24px] text-copy">
            We specialize in property sales and purchases, ensuring a smooth and
            successful transaction for clients.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-3">
          <Reveal>
            <ServiceCard service={services[1]} />
          </Reveal>
          <Reveal delayClass="delay-150">
            <ServiceCard service={services[0]} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

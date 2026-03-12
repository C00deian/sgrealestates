import Reveal from "../components/Reveal";
import ActionPill from "../components/ActionPill";
import InfoMapSection from "../components/InfoMapSection";
import { propertiesPage, sharedMapSrc } from "../data/pageContent";

function PropertyCard({ item, delayClass = "delay-100" }) {
  return (
    <Reveal delayClass={delayClass}>
      <article>
        <img
          src={item.image}
          alt={item.alt}
          className="h-[320px] w-full rounded-t-md object-cover md:h-[384px]"
        />
        <div className="py-12 md:px-[52px] md:pt-8 bg-gray-100">
          <h6 className="font-sans text-[18px] font-semibold leading-[23.4px] text-[#1a1a1c]">
            {item.title}
          </h6>
          <p className="mt-[15px] max-w-[29ch] font-sans text-[16px] leading-[24px] text-copy">
            {item.description}
          </p>
          <p className="mt-[9px] font-sans text-[18px] font-semibold leading-[27px] text-[#1a1a1c]">
            {item.price}
          </p>
          <div className="mt-[29px]">
            <ActionPill
              blue
              className="h-[56px] w-[167px] px-0 font-['Inter'] font-normal md:w-[179px]"
            >
              {item.action}
            </ActionPill>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Properties() {
  return (
    <>
      <section className="bg-white px-4 py-4 md:px-0">

        <div className="pb-6 pt-16 text-center md:pb-10 md:pt-14">
          <Reveal className="mx-auto max-w-[360px]">
            <h1 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20] md:text-[48px] md:leading-[62.4px]">
              {propertiesPage.heroListings.title}
            </h1>
          </Reveal>
          <Reveal className="mx-auto md:mt-[18px]">
            <p className="font-sans text-[16px] leading-[24px] text-copy">
              {propertiesPage.heroListings.description}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-[1224px] pt-10 md:pt-20">
          <div className="grid gap-16 md:grid-cols-3 md:gap-3">
            {propertiesPage.heroListings.groups[0].map((item, index) => (
              <PropertyCard
                key={item.title}
                item={item}
                delayClass={index === 0 ? "delay-100" : index === 1 ? "delay-150" : "delay-200"}
              />
            ))}
          </div>
          <div className="grid gap-16 pt-5 md:pt-10 md:grid-cols-3 md:gap-3">
            {propertiesPage.heroListings.groups[1].map((item, index) => (
              <PropertyCard
                key={item.title}
                item={item}
                delayClass={index === 0 ? "delay-100" : index === 1 ? "delay-150" : "delay-200"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-4 md:px-0">
        <div className="mx-auto max-w-[1224px] pb-10 pt-10 md:py-14">
          <Reveal className="mx-auto max-w-[400px] text-center">
            <h3 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20] md:text-[48px] md:leading-[62.4px]">
              {propertiesPage.gallery.title}
            </h3>
          </Reveal>
          <Reveal className="mx-auto mt-6 max-w-[504px] text-center">
            <p className="font-sans text-[16px] leading-[24px] text-[#1a1a1c]">
              {propertiesPage.gallery.description}
            </p>
          </Reveal>

          <Reveal className="mt-10 md:mt-14">
            <img
              src={propertiesPage.gallery.heroImage.src}
              alt={propertiesPage.gallery.heroImage.alt}
              className="h-[320px] w-full rounded-[16px] object-cover md:h-[544px]"
            />
          </Reveal>

          <div className="mt-4 grid gap-4 md:mt-[14px] md:grid-cols-5 md:gap-3">
            {propertiesPage.gallery.thumbnails.map((image, index) => (
              <Reveal key={image.alt} delayClass={index % 2 === 0 ? "delay-100" : "delay-150"}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-[202px] w-full rounded-[16px] object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <InfoMapSection
        title={propertiesPage.details.title}
        description={propertiesPage.details.description}
        labelOne={propertiesPage.details.labelOne}
        valueOne={propertiesPage.details.valueOne}
        labelTwo={propertiesPage.details.labelTwo}
        valueTwo={propertiesPage.details.valueTwo}
        mapSrc={sharedMapSrc}
      />
    </>
  );
}

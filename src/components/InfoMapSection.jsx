import Reveal from "./Reveal";

export default function InfoMapSection({
  title,
  description,
  labelOne,
  valueOne,
  labelTwo,
  valueTwo,
  mapSrc,
}) {
  return (
    <section className="bg-white px-4 py-4 md:px-0 md:my-4">
      <div className="mx-auto grid max-w-[1224px] gap-8 md:grid-cols-[1fr_606px] md:items-start md:gap-3">
        <div>
          <Reveal className="max-w-[504px]">
            <h3 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20] md:text-[48px] md:leading-[62.4px]">
              {title}
            </h3>
          </Reveal>
          <Reveal className="mt-5 max-w-[503px]">
            <p className="font-sans text-[16px] text-copy">{description}</p>
          </Reveal>
          <Reveal className="mt-5 md:mt-10">
            <p className="font-sans text-[16px] font-semibold text-ink">
              {labelOne}
            </p>
          </Reveal>
          <Reveal className="mt-1 md:mt-2">
            <p className="font-sans text-[16px] text-copy">{valueOne}</p>
          </Reveal>
          <Reveal className="mt-10 md:mt-10">
            <p className="font-sans text-[16px] font-semibold text-ink">
              {labelTwo}
            </p>
          </Reveal>
          <Reveal className="mt-1 md:mt-2">
            <p className="font-sans text-[16px] text-copy">{valueTwo}</p>
          </Reveal>
        </div>

        <Reveal className="overflow-hidden rounded-[16px]">
          <iframe
            title={title}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[240px] w-full border-0 md:h-[383px]"
          />
        </Reveal>
      </div>
    </section>
  );
}

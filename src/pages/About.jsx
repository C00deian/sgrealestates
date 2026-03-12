import Reveal from "../components/Reveal";
import ActionPill from "../components/ActionPill";
import { aboutPage } from "../data/pageContent";

function HighlightCard({ card, delayClass = "delay-100" }) {
  return (
    <Reveal delayClass={delayClass}>
      <article className="group">
        <img
          src={card.image}
          alt={card.alt}
          className="h-[240px] w-full rounded-[20px] object-cover md:h-[360px]"
        />

        <div className="flex items-start justify-between gap-4 pt-6">
          <div className="">
            <h5 className="font-sans text-[20px] font-semibold leading-[26px] text-ink md:text-[26px] md:leading-[33.8px]">
              {card.title}
              <span className="pt-1 pl-10 font-sans text-[28px] leading-none text-ink md:text-[32px]">→</span>

            </h5>
            <p className="mt-4 max-w-[34ch] font-sans text-[16px] leading-[24px] text-copy">
              {card.description}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function About() {
  return (
    <>
      <section className="bg-white px-4 py-4 md:px-0">
        <div className="mx-auto max-w-[1224px] pt-10 md:pt-20">
          <div className="grid gap-10 md:grid-cols-[376px_400px_400px] md:items-start md:gap-3">
            <div className="pt-0 md:pt-6">
              <Reveal className="max-w-[376px]">
                <h3 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20] md:text-[48px] md:leading-[62.4px]">
                  {aboutPage.intro.title}
                </h3>
              </Reveal>
              <Reveal className="mt-6 max-w-[360px] md:mt-8">
                <p className="font-sans text-[16px] leading-[24px] text-copy">
                  {aboutPage.intro.description}
                </p>
              </Reveal>
              <Reveal className="mt-10 md:mt-[99px]">
                <ActionPill outlined className="w-[194px] px-0">
                  {aboutPage.intro.button}
                </ActionPill>
              </Reveal>
            </div>

            {aboutPage.intro.images.map((image, index) => (
              <Reveal key={image.alt} delayClass={index === 0 ? "delay-100" : "delay-150"}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-[224px] w-full rounded-[20px] object-cover md:h-[464px]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-4 md:px-0">
        <div className="mx-auto max-w-[1224px] pb-10 pt-6 md:py-14">
          <div className="overflow-hidden md:grid md:grid-cols-[612px_612px]">
            <Reveal>
              <img
                src={aboutPage.testimonial.image.src}
                alt={aboutPage.testimonial.image.alt}
                className="h-[320px] w-full object-cover md:h-[464px]"
              />
            </Reveal>
            <Reveal className="bg-brown px-5 py-14 text-center md:px-[106px] md:py-[61px]">
              <p className="font-sans text-[22px] leading-[28.6px] text-white">★★★★★</p>
              <p className="mx-auto mt-10 max-w-[400px] font-sans text-[18px] leading-[27px] text-white md:mt-[33px]">
                {aboutPage.testimonial.quote}
              </p>
              <img
                src={aboutPage.testimonial.badge.src}
                alt={aboutPage.testimonial.badge.alt}
                className="mx-auto mt-10 h-[46px] w-[47px] rounded-full object-cover md:mt-[66px] md:h-12 md:w-12"
              />
              <p className="mt-6 font-sans text-[16px] leading-[24px] text-white md:mt-5">
                {aboutPage.testimonial.author}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-10 pt-4 md:px-0 md:pb-20 md:pt-10">
        <div className="mx-auto max-w-[1224px]">
          <Reveal className="mx-auto max-w-[420px] text-center">
            <h3 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20] md:text-[48px] md:leading-[62.4px]">
              {aboutPage.highlights.title}
            </h3>
          </Reveal>
          <Reveal className="mx-auto mt-6 max-w-[399px] text-center">
            <p className="font-sans text-[16px] leading-[24px] text-copy">
              {aboutPage.highlights.description}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-x-3 md:gap-y-10">
            {aboutPage.highlights.cards.map((card, index) => (
              <HighlightCard
                key={card.title}
                card={card}
                delayClass={index % 2 === 0 ? "delay-100" : "delay-150"}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

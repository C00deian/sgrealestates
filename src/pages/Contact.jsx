import { useState } from "react";
import Reveal from "../components/Reveal";
import InfoMapSection from "../components/InfoMapSection";
import { contactPage, sharedMapSrc } from "../data/pageContent";

function ContactHeroForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-[20px] bg-white p-[30px] shadow-none"
    >
      <div className="space-y-[15px]">
        {contactPage.hero.form.fields.map((field) => (
          <div key={field.name}>
            <label className="font-sans text-[14px] font-medium leading-[21px] text-ink">
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                required={field.required}
                placeholder={field.placeholder}
                rows={5}
                className="mt-2 min-h-[120px] w-full rounded-[10px] border border-[#b8c0cc] bg-white px-4 py-3 font-sans text-[16px] leading-[24px] text-ink outline-none transition-[border-color] duration-200 ease-[ease] placeholder:text-ink/60 focus:border-ink"
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                required={field.required}
                placeholder={field.placeholder}
                className="mt-2 h-[56px] w-full rounded-[10px] border border-[#b8c0cc] bg-white px-4 font-sans text-[16px] leading-[24px] text-ink outline-none transition-[border-color] duration-200 ease-[ease] placeholder:text-ink/60 focus:border-ink"
              />
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-[15px] inline-flex h-[51px] w-full items-center justify-center rounded-[50px] bg-brown px-8 font-sans text-[16px] text-white transition-opacity duration-200 ease-[ease] hover:opacity-90 md:text-[14px]"
      >
        {contactPage.hero.form.button}
      </button>

      {submitted ? (
        <p className="mt-4 font-sans text-[14px] leading-[21px] text-copy">
          {contactPage.hero.form.successMessage}
        </p>
      ) : null}
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <section
        className="relative overflow-hidden bg-[#261f1f] px-4 py-4 md:px-0"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 20, 26, 0.45), rgba(13, 20, 26, 0.45)), url(${contactPage.hero.background})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto max-w-[1224px] pt-16 md:pt-20">
          <Reveal className="mx-auto max-w-[360px] text-center">
            <h1 className="font-sans text-[32px] font-semibold leading-[41.6px] text-white md:text-[48px] md:leading-[62.4px]">
              {contactPage.hero.title}
            </h1>
          </Reveal>
          <Reveal className="mx-auto mt-[14px] max-w-[503px] text-center">
            <p className="font-sans text-[16px] leading-[24px] text-white">
              {contactPage.hero.description}
            </p>
          </Reveal>
          <Reveal className="mx-auto mt-[33px] w-full max-w-[606px] pb-[85px] md:pb-[69px]">
            <ContactHeroForm />
          </Reveal>
        </div>
      </section>

      <InfoMapSection
        title={contactPage.details.title}
        description={contactPage.details.description}
        labelOne={contactPage.details.labelOne}
        valueOne={contactPage.details.valueOne}
        labelTwo={contactPage.details.labelTwo}
        valueTwo={contactPage.details.valueTwo}
        mapSrc={sharedMapSrc}
      />
    </>
  );
}

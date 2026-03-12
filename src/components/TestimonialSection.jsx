import Reveal from "./Reveal";
import { testimonialBadge, testimonialImage } from "../data/siteData";

export default function TestimonialSection() {
  return (
    <section className="bg-white">
      <div className="relative mx-auto hidden h-[622px] w-full max-w-[1224px] md:block border-black">
        <Reveal className="absolute left-0 top-[172px]">
          <img
            src={testimonialImage}
            alt="A modern, single-story house with clean lines and a contemporary design. The facade features large windows and a wooden double door entry. The house is accented by stone details and illuminated by exterior lighting. The sky is a deep, twilight blue with hints of purple. A well-manicured lawn and a 'For Sale' sign are visible in the foreground."
            className="h-[464px] w-[612px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-[612px] top-[172px] h-[464px] w-[612px] bg-brown" />
        <Reveal className="absolute left-[821px] top-[176px] w-[194px]">
          <p className="text-center font-sans text-[22px] font-normal leading-[28.6px] text-white">
            ★★★★★
          </p>
        </Reveal>
        <Reveal className="absolute left-[894px] top-[369px]">
          <img
            src={testimonialBadge}
            alt="A red sign with the word 'Sale' is mounted on the roof of a building, positioned against a backdrop of tall green trees under a cloudy sky."
            className="h-12 w-12 rounded-full object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-[718px] top-[237px] w-[400px]">
          <p className="text-center font-sans text-[18px] font-normal leading-[27px] text-white">
            SG Real Estates made my property sale seamless and stress-free.
            Highly recommend their professional services!
          </p>
        </Reveal>
        <Reveal className="absolute left-[718px] top-[428px] w-[400px]">
          <p className="text-center font-sans text-[16px] font-normal leading-[24px] text-white">
            John Doe
          </p>
        </Reveal>
      </div>
      <div className="relative mx-auto h-[824px] w-[328px] md:hidden">
        <Reveal className="absolute left-0 top-[40px]">
          <img
            src="https://images.unsplash.com/photo-1700074788751-34099265f014?auto=format&fit=crop&w=328&h=320"
            alt="A modern, single-story house with clean lines and a contemporary design. The facade features large windows and a wooden double door entry. The house is accented by stone details and illuminated by exterior lighting. The sky is a deep, twilight blue with hints of purple. A well-manicured lawn and a 'For Sale' sign are visible in the foreground."
            className="h-[320px] w-[328px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-0 top-[120px] h-[424px] w-[328px] bg-brown" />
        <Reveal className="absolute left-[10px] top-[607px] w-[308px]">
          <p className="text-center font-sans text-[22px] font-normal leading-[28.6px] text-white">
            ★★★★★
          </p>
        </Reveal>
        <Reveal className="absolute left-[121px] top-[811px] -translate-y-full">
          <img
            src="https://images.unsplash.com/photo-1702246357824-a32be0d44883?auto=format&fit=crop&w=47&h=46"
            alt="A red sign with the word 'Sale' is mounted on the roof of a building, positioned against a backdrop of tall green trees under a cloudy sky."
            className="h-[46px] w-[47px] rounded-full object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-[19px] top-[669px] w-[291px]">
          <p className="text-center font-sans text-[18px] font-normal leading-[27px] text-white">
            SG Real Estates made my property sale seamless and stress-free.
            Highly recommend their professional services!
          </p>
        </Reveal>
        <Reveal className="absolute left-[31px] top-[870px] -translate-y-full w-[266px]">
          <p className="text-center font-sans text-[16px] font-normal leading-[24px] text-white">
            John Doe
          </p>
        </Reveal>
      </div>
    </section>
  );
}

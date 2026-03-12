import Reveal from "./Reveal";
import { Link } from "react-router-dom";
import { aboutImages } from "../data/siteData";

function OutlineButton({ children }) {
  return (
    <Link
      to="/contact"
      className="flex h-[56px] items-center justify-center rounded-[28px] border border-ink bg-transparent font-sans text-[16px] font-medium text-ink transition-[color,border-color,background-color] duration-200 ease-[ease]"
    >
      {children}
    </Link>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="bg-white">
      <div className="relative mx-auto hidden h-[1227px] w-full max-w-[1224px] md:block">
        <Reveal className="absolute left-0 top-[180px] w-[440px]">
          <h3 className="font-sans text-[48px] font-semibold leading-[62.4px] text-[#1d1e20]">
            Welcome to SG Real Estates
          </h3>
        </Reveal>
        <Reveal className="absolute left-0 top-[318px] w-[400px]">
          <p className="font-sans text-[16px] font-normal leading-[24px] text-copy">
            We are a dedicated real estate agency specializing in property sales
            and purchases, committed to helping you find your dream home or
            investment.
          </p>
        </Reveal>
        <Reveal className="absolute left-0 top-[435px] w-[194px]">
          <OutlineButton>Contact</OutlineButton>
        </Reveal>
        <Reveal className="absolute left-[612px] top-[80px]">
          <img
            src={aboutImages.hero}
            alt="A real estate auction sign displaying the word 'SOLD' in bold red letters. The sign includes images of a home's interior featuring a living room with modern furniture, and it is set against the backdrop of trees and sky."
            className="h-[464px] w-[612px] rounded-[20px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-0 top-[748px]">
          <img
            src={aboutImages.collageLeft}
            alt="A view of the upper floors of a light-colored building with multiple windows and ornate architectural details. A red and white 'For Sale' sign with contact information is visible on the building's facade. The building is surrounded by greenery, and there are overhead utility lines. The sky above is partly cloudy with patches of blue."
            className="h-[480px] w-[400px] rounded-[20px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-[343px] top-[800px]">
          <img
            src={aboutImages.collageRight}
            alt="An old wooden house with a brown tiled roof stands in front of two modern high-rise apartment buildings. The house has a weathered appearance with a small window, and there is a 'for sale' sign on the side. The modern buildings behind are much taller, with multiple balconies and windows. The sky is a clear blue."
            className="h-[344px] w-[263px] rounded-[20px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-[721px] top-[780px] w-[449px]">
          <h3 className="font-sans text-[48px] font-semibold leading-[62.4px] text-[#1d1e20]">
            About SG Real Estates
          </h3>
        </Reveal>
        <Reveal className="absolute left-[721px] top-[923px] w-[400px]">
          <p className="font-sans text-[16px] font-normal leading-[24px] text-copy">
            Our team is passionate about real estate, providing expert guidance
            and personalized service to ensure a seamless buying or selling
            experience for our clients.
          </p>
        </Reveal>
      </div>
      <div className="relative mx-auto h-[1280px] w-[328px] md:hidden">
        <Reveal className="absolute left-0 top-[40px] w-[328px]">
          <h3 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20]">
            Welcome to SG Real Estates
          </h3>
        </Reveal>
        <Reveal className="absolute left-0 top-[168px] w-[328px]">
          <p className="font-sans text-[16px] font-normal leading-[24px] text-copy">
            We are a dedicated real estate agency specializing in property sales
            and purchases, committed to helping you find your dream home or
            investment.
          </p>
        </Reveal>
        <Reveal className="absolute left-0 top-[306px] w-[164px]">
          <OutlineButton>Contact</OutlineButton>
        </Reveal>
        <Reveal className="absolute left-0 top-[429px]">
          <img
            src="https://images.unsplash.com/photo-1672870153272-1ce7b03bf04b?auto=format&fit=crop&w=656&h=448"
            alt="A real estate auction sign displaying the word 'SOLD' in bold red letters. The sign includes images of a home's interior featuring a living room with modern furniture, and it is set against the backdrop of trees and sky."
            className="h-[224px] w-[328px] rounded-[20px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-0 top-[696px] w-[328px]">
          <h3 className="font-sans text-[32px] font-semibold leading-[41.6px] text-[#1d1e20]">
            About SG Real Estates
          </h3>
        </Reveal>
        <Reveal className="absolute left-0 top-[808px] w-[328px]">
          <p className="font-sans text-[16px] font-normal leading-[24px] text-copy">
            Our team is passionate about real estate, providing expert guidance
            and personalized service to ensure a seamless buying or selling
            experience for our clients.
          </p>
        </Reveal>
        <Reveal className="absolute left-0 top-[961px]">
          <img
            src="https://images.unsplash.com/photo-1685219789185-15f3fab44379?auto=format&fit=crop&w=412&h=578"
            alt="A view of the upper floors of a light-colored building with multiple windows and ornate architectural details. A red and white 'For Sale' sign with contact information is visible on the building's facade. The building is surrounded by greenery, and there are overhead utility lines. The sky above is partly cloudy with patches of blue."
            className="h-[289px] w-[206px] rounded-[20px] object-cover"
          />
        </Reveal>
        <Reveal className="absolute left-[156px] top-[985px]">
          <img
            src="https://images.unsplash.com/photo-1566770513587-c0667d61f6f9?auto=format&fit=crop&w=720&h=892"
            alt="An old wooden house with a brown tiled roof stands in front of two modern high-rise apartment buildings. The house has a weathered appearance with a small window, and there is a 'for sale' sign on the side. The modern buildings behind are much taller, with multiple balconies and windows. The sky is a clear blue."
            className="h-[213px] w-[172px] rounded-[20px] object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

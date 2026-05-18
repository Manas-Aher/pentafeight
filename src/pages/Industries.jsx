import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import IndustryCard from '../components/IndustryCard';
import FAQSection from '../components/FAQSection';
import FixedImageCTA from '../components/FixedImageCTA';
import { indiaOffices } from '../data/offices';

gsap.registerPlugin(ScrollTrigger);

const industriesData = [
  {
    title: "Pharmaceuticals",
    description: "The pharmaceutical industry requires highly\ncustomized supply chain solutions. Our\ntemperature-controlled warehouse ensures\nseamless end-to-end service, prioritizing\ntransparency and attention to detail for precise and\nreliable shipments.",
    iconImgSrc: "/images/icons/card1.png"
  },
  {
    title: "Chemicals",
    description: "We follow IATA guidelines for chemical imports\nand exports, offering competitive options. With\nstrong authority relations and continuous\nmonitoring, we ensure a smooth, compliant, and\nefficient supply chain experience.",
    iconImgSrc: "/images/icons/card2.png"
  },
  {
    title: "Textiles",
    description: "We are sensitive to the tightly controlled\nconsignments and seasonality within the textile\nindustry. We optimize your supply chain through\nour distribution and consolidation services. Our\ndoor to door offerings and constant shipment\ntracking allow you to efficiently monitor your\nconsignments.",
    iconImgSrc: "/images/icons/card3.png"
  },
  {
    title: "Energy",
    description: "As an organization we have kept up with the\ngrowing consumption of renewable energy\nthrough our forward looking perspective. We have\nsupported the transport of cutting edge tools used\nto generate renewable energy by coming up with\ncreative methods to serve emerging markets.",
    iconImgSrc: "/images/icons/card4.png"
  },
  {
    title: "Automobile",
    description: "Our adaptable nature allows us to handle\ninventory of any dimension and value for the\nautomobile industry. We demonstrate the same\nflexibility by catering to the dynamic market trends\nof this industry across our global network.",
    iconImgSrc: "/images/icons/card5.png"
  },
  {
    title: "Packaging",
    description: "The packaging industry needs forwarders with a\nwidespread reach. We are able to offer this\nthrough our global partnerships and diverse\nnetwork of carriers. Our experienced team uses\nthis network to provide you with timely and\naffordable solutions.",
    iconImgSrc: "/images/icons/card6.png"
  },
  {
    title: "Time Critical Cargo",
    description: "We leverage strong carrier relations to secure\npriority pricing while ensuring swift, efficient\noperations for time-critical cargo.",
    iconImgSrc: "/images/icons/card7.png"
  },
  {
    title: "Glassware",
    description: "Our team is acquainted with the extensive reach\nand distribution network of the glassware industry.\nWe couple our global supply chain knowledge with\nmaterial handling expertise to ensure your\nshipments are transported reliably and efficiently.",
    iconImgSrc: "/images/icons/card8.png"
  },
  {
    title: "Electronics",
    description: "We ensure the safe and efficient transport of\nelectronic goods, protecting sensitive components\nfrom damage and delays. Our logistics solutions\nhelp businesses meet market demands while\noptimizing supply chain costs.",
    iconImgSrc: "/images/icons/card9.png"
  }
];

const formatIndustryDescription = (description) =>
  description.split('\n').map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      <br />
    </React.Fragment>
  ));

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const smoothStep = (value) => {
  const progress = clamp(value);

  return progress * progress * (3 - 2 * progress);
};

const getIndustryCardStyle = (index, progress) => {
  if (progress <= 0.001) {
    const initialLayout = [
      { left: '31%', offsetY: '38vh', opacity: 1, scale: 1 },
      { left: '72%', offsetY: '58vh', opacity: 1, scale: 0.98 },
    ];
    const initialCard = initialLayout[index];

    return {
      left: initialCard?.left || '50%',
      opacity: initialCard?.opacity || 0,
      zIndex: index + 1,
      transform: `translate(-50%, calc(-50% + ${initialCard?.offsetY || '80vh'})) scale(${
        initialCard?.scale || 0.96
      })`,
    };
  }

  const layout = [
    { left: '31%', start: 0.02 },
    { left: '69%', start: 0.09 },
    { left: '30%', start: 0.18 },
    { left: '66%', start: 0.27 },
    { left: '32%', start: 0.36 },
    { left: '70%', start: 0.45 },
    { left: '30%', start: 0.55 },
    { left: '66%', start: 0.65 },
    { left: '50%', start: 0.76 },
  ];
  const { left, start } = layout[index] || layout[layout.length - 1];
  const duration = 0.28;
  const localProgress = clamp((progress - start) / duration);
  const enterProgress = smoothStep(localProgress / 0.32);
  const exitProgress = smoothStep((localProgress - 0.58) / 0.42);
  const offsetY =
    localProgress < 0.32
      ? 72 * (1 - enterProgress)
      : localProgress < 0.58
        ? 0
        : 82 * exitProgress;
  const exitLeft = [2, 3].includes(index) ? `${Number.parseFloat(left) + (50 - Number.parseFloat(left)) * exitProgress}%` : left;
  const opacity = smoothStep(localProgress / 0.12) * (1 - smoothStep((localProgress - 0.86) / 0.14));
  const scale = 0.96 + (1 - Math.abs(offsetY) / 82) * 0.04;

  return {
    left: exitLeft,
    opacity,
    zIndex: index + 1,
    transform: `translate(-50%, calc(-50% + ${offsetY}vh)) scale(${scale})`,
  };
};

const AnimatedIndustriesSection = () => {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const media = gsap.matchMedia();

    media.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=360%',
        scrub: 1.1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (Math.abs(self.progress - progressRef.current) < 0.0015) return;

          progressRef.current = self.progress;
          setScrollProgress(self.progress);
        },
      });
    });

    return () => media.revert();
  }, []);

  const titleProgress = clamp(scrollProgress / 0.18);

  return (
    <>
      <section ref={sectionRef} className="relative hidden h-screen overflow-hidden bg-[#f9f9f9] lg:block">
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[42%] z-20 w-full max-w-[620px] -translate-x-1/2 px-6 text-center"
          style={{
            opacity: 1 - titleProgress,
            transform: `translate(-50%, ${-80 * titleProgress}px)`,
          }}
        >
          <h1
            className="mb-6 text-[50px] font-light tracking-[0.1em] text-[#8e8e8e]"
            style={{ fontFamily: 'Roboto, Arial, sans-serif' }}
          >
            INDUSTRIES
          </h1>
          <p className="text-[20px] font-normal leading-relaxed text-[#8e8e8e]">
            Over the past two decades we have been coming up
            <br />
            with innovative ways to enable global trade across
            <br />
            various industries.
          </p>
        </motion.div>

        <div className="absolute inset-0 z-10">
          {industriesData.map((industry, index) => (
            <div
              key={industry.title}
              className="absolute top-1/2 h-[350px] w-[350px] will-change-transform"
              style={getIndustryCardStyle(index, scrollProgress)}
            >
              <IndustryCard
                title={industry.title}
                description={formatIndustryDescription(industry.description)}
                iconImgSrc={industry.iconImgSrc}
                className="h-[350px] max-w-[350px]"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-[140px] max-w-[1200px] px-5 sm:px-6 md:mt-[220px] md:px-12 lg:hidden">
        <div className="mx-auto max-w-[600px] text-center">
          <h1
            className="mb-6 text-4xl font-light tracking-[0.08em] text-[#8e8e8e] md:text-[50px] md:tracking-[0.1em]"
            style={{ fontFamily: 'Roboto, Arial, sans-serif' }}
          >
            INDUSTRIES
          </h1>
          <p className="text-[16px] font-normal leading-relaxed text-[#8e8e8e]">
            Over the past two decades we have been coming up
            <br className="hidden md:block" />
            with innovative ways to enable global trade across
            <br className="hidden md:block" />
            various industries.
          </p>
        </div>

        <div className="mt-16 grid w-full grid-cols-1 justify-items-center gap-x-8 gap-y-10 md:mt-24 md:grid-cols-2 md:gap-y-12">
          {industriesData.map((industry) => (
            <div
              key={industry.title}
              className="flex w-full justify-center"
            >
              <IndustryCard
                title={industry.title}
                description={formatIndustryDescription(industry.description)}
                iconImgSrc={industry.iconImgSrc}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

const Industries = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#f9f9f9] font-sans">
      {/* Top Navigation */}
      <Navbar />

      {/* Side Label Image */}
      <img
        src="/images/sidelabel.png"
        alt="PentaKÜHL"
        className="fixed left-0 top-1/2 z-40 hidden h-[170px] w-[37px] -translate-y-1/2 object-fill md:block"
      />

      <AnimatedIndustriesSection />

      <div className="mt-16 hidden w-full grid-cols-1 justify-items-center gap-x-8 gap-y-10 md:mt-24 md:grid-cols-2 md:gap-y-12 lg:grid lg:grid-cols-3">
          {industriesData.map((industry, index) => {
            const formattedDescription = industry.description.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                <br />
              </React.Fragment>
            ));

            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: (index % 3) * 0.15 }}
                className="w-full flex justify-center"
              >
                <IndustryCard
                  title={industry.title}
                  description={formattedDescription}
                  iconImgSrc={industry.iconImgSrc}
                />
              </motion.div>
            );
          })}
      </div>


      <div className="mx-auto hidden max-w-[1200px] px-5 sm:px-6 md:px-12 lg:block">
        <FAQSection className="mt-20 w-full md:mt-36" />
      </div>

      <FixedImageCTA className="mt-20 md:mt-36" />

      {/* Offices & Locations Grid Section (At the absolute bottom, centered with custom line illustration backdrop) */}
      <div 
        className="relative isolate mt-20 w-full overflow-hidden bg-white pt-12 md:mt-36 md:pt-16"
        style={{ 
          fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
        }}
      >
        {/* Clean Vector Background Graphic */}
        <img 
          src="/images/bgImage.svg" 
          alt="" 
          className="pointer-events-none absolute bottom-0 left-0 z-[-1] hidden h-[150%] w-[55%] object-contain object-left-bottom opacity-20 sm:block" 
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 text-left sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-24">
            
            {/* Row 1, Col 1: India Offices Header */}
            <motion.div 
              className="flex flex-col pr-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="mb-4 text-[28px] font-normal leading-tight tracking-tight text-black sm:text-[30px]">
                Our <span className="text-[#f06c30]" style={{ fontFamily: '"Comic Sans MS", "Comic Sans", cursive', fontWeight: 'normal' }}>India</span> Offices
              </h1>
              <p className="text-sm text-black font-medium leading-relaxed max-w-[280px]">
                Penta Freight delivers seamless logistics across India, with branches in key cities for your convenience.
              </p>
            </motion.div>

            {indiaOffices.slice(0, -1).map((office, idx) => (
              <motion.div 
                key={office.city}
                className="flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
              >
                <h2 className="text-[20px] font-normal text-black mb-3">
                  {office.city}
                </h2>

                <a 
                  href={office.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#666] font-light leading-relaxed mb-2.5 max-w-[260px] hover:text-[#f06c30] transition-colors block"
                >
                  {office.address}
                </a>

                <p className="text-sm text-[#666] font-light">
                  {office.phone}
                </p>
              </motion.div>
            ))}

            <motion.div 
              className="flex flex-col pr-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h1 className="mb-4 text-[28px] font-normal leading-tight tracking-tight text-black sm:text-[30px]">
                Our <span className="text-[#f06c30]" style={{ fontFamily: '"Comic Sans MS", "Comic Sans", cursive', fontWeight: 'normal' }}>USA</span> Office
              </h1>
              <p className="text-sm text-black font-medium leading-relaxed max-w-[280px]">
                Penta Freight has expanded its operations globally, beginning with the USA, to offer continuous support across continents.
              </p>
            </motion.div>

            {indiaOffices.length > 0 && (() => {
              const lastOffice = indiaOffices[indiaOffices.length - 1];

              return (
                <motion.div 
                  key={lastOffice.city}
                  className="flex flex-col"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: indiaOffices.length * 0.1 }}
                >
                  <h2 className="text-[20px] font-normal text-black mb-3">
                    {lastOffice.city}
                  </h2>

                  <a 
                    href={lastOffice.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#666] font-light leading-relaxed mb-2.5 max-w-[260px] hover:text-[#f06c30] transition-colors block"
                  >
                    {lastOffice.address}
                  </a>

                  <p className="text-sm text-[#666] font-light">
                    {lastOffice.phone}
                  </p>
                </motion.div>
              );
            })()}

            {/* Spacers */}
            <div className="hidden lg:block"></div>
            <div className="hidden lg:block"></div>

          </div>
        </div>

        <footer className="relative z-10 mt-28">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 border-t border-[#e5e5e5] px-5 py-9 text-black sm:px-6 md:flex-row md:items-center md:justify-between md:px-12">
            <p className="text-sm md:text-[16px] font-normal">
              &copy; 2026 Penta Freight. All Rights Reserved
            </p>

            <a
              href="https://www.linkedin.com/company/penta-freight-pvt-ltd-/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Penta Freight on LinkedIn"
              className="w-9 h-9 rounded-full border border-[#d8d8d8] bg-white flex items-center justify-center text-black hover:text-[#f06c30] hover:border-[#f06c30] transition-colors md:absolute md:left-1/2 md:-translate-x-1/2"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6.94 8.98H3.76V20h3.18V8.98ZM5.35 4C4.31 4 3.5 4.76 3.5 5.73c0 .98.79 1.74 1.81 1.74h.02c1.06 0 1.72-.76 1.72-1.74C7.03 4.76 6.38 4 5.35 4ZM20.5 13.68c0-3.22-1.72-4.72-4.02-4.72-1.85 0-2.68 1.02-3.14 1.74V8.98h-3.18c.04 1.03 0 11.02 0 11.02h3.18v-6.15c0-.33.02-.66.12-.89.26-.66.84-1.34 1.82-1.34 1.29 0 1.8 1.01 1.8 2.48V20h3.18l.24-6.32Z" />
              </svg>
            </a>

            <div className="flex flex-wrap items-center gap-5 md:gap-6 text-sm md:text-[16px]">
              <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-[#f06c30]"></span>
              <a href="/privacy-policy" className="hover:text-[#f06c30] transition-colors">
                Privacy Policy
              </a>
              <span className="w-2 h-2 rounded-full bg-[#cfcfcf]"></span>
              <a href="/terms-and-conditions" className="hover:text-[#f06c30] transition-colors">
                Terms and Conditions
              </a>
            </div>
          </div>
        </footer>
      </div>

    </div>
  );
};

export default Industries;


import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import SeriesGuide from '../components/SeriesGuide';
import FAQSection from '../components/FAQSection';
import FixedImageCTA from '../components/FixedImageCTA';
import { indiaOffices } from '../data/offices';

gsap.registerPlugin(ScrollTrigger);

const productSolutions = [
  {
    title: 'Parcel Shippers',
    description: 'We understand the unique challenges faced by parcel shippers and offer tailored solutions for seamless shipping.',
    cta: 'Parcel Shippers',
    rows: [
      {
        label: 'Single Use',
        logos: [
          '/images/coolguardPCM.png',
          '/images/coolguardAdvance.png',
        ],
      },
      {
        label: 'Reusable',
        logos: ['/images/credoCube.png'],
      },
    ],
  },
  {
    title: 'Pallet Shippers',
    description: 'We provide tailored services for pallet shippers, ensuring your cargo arrives safely and efficiently.',
    cta: 'Pallet Shippers',
    rows: [
      {
        label: 'Single Use',
        logos: [
          '/images/coolpall.png',
          '/images/coolpallAdvance.png',
        ],
      },
      {
        label: 'Reusable',
        logos: [
          '/images/credoXtreme.png',
          '/images/credoCargo.png',
        ],
      },
    ],
  },
];

const featureRows = [
  [
    'Tailored Freight Solutions',
    'Robust Load Security',
    'Expert Logistics Support',
    'Tailored Freight Solutions',
    'Robust Load Security',
    'Expert Logistics Support',
  ],
  [
    'End-to-End Supply Chain Management',
    'Flexible Shipping Schedules',
    'Volume Discounts',
    'End-to-End Supply Chain Management',
    'Flexible Shipping Schedules',
    'Volume Discounts',
  ],
];

const pentakuhlFaqs = [
  {
    question: 'What is Penta Kuhl?',
    answer: 'Penta Kuhl is an innovative logistics solution that integrates technology to optimize supply chain management and enhance efficiency.',
  },
  {
    question: 'How does Penta Kuhl ensure cargo safety?',
    answer: 'We utilize advanced tracking systems, secure storage facilities, and stringent handling protocols to ensure the safety of your cargo.',
  },
  {
    question: 'What types of cargo can Penta Kuhl handle?',
    answer: 'Penta Kuhl is equipped to manage various cargo types, including perishable goods, heavy equipment, and general freight.',
  },
  {
    question: 'Is there customer support available for Penta Kuhl users?',
    answer: 'Yes, our dedicated customer support team is available to assist you with any inquiries or issues regarding our services.',
  },
];

const ProductSolutionPanel = ({ solution, panelRef, contentClassName = '', style, compact = false }) => (
  <div
    ref={panelRef}
    style={style}
    className={`product-solution-panel relative z-10 bg-white ${
      compact ? 'min-h-[520px] w-full' : ''
    }`}
  >
    <div
      className={`absolute inset-0 z-10 flex flex-col items-center overflow-hidden py-8 md:py-10 ${contentClassName}`}
    >
      <h2 className="mb-4 text-center text-[22px] font-normal leading-tight text-black md:mb-6 md:text-[35px] lg:text-[50px]">
        {solution.title}
      </h2>
      <p className="w-[90%] text-center text-[14px] leading-[1.55] text-black md:text-[18px] lg:text-[20px]">
        {solution.description}
      </p>

      <div className="mt-6 flex w-full flex-col gap-6 px-4 md:mt-10 md:gap-10 md:px-6 lg:px-12">
        {solution.rows.map((row) => (
          <div key={row.label} className="grid min-h-[92px] grid-cols-1 p-3 bg-shadow md:grid-cols-3">
            <div className="mb-4 flex items-center justify-center md:mb-0 md:justify-start">
              <h3 className="text-[16px] font-medium text-black md:pl-2 md:text-[22px] lg:text-[30px]">
                {row.label}
              </h3>
            </div>

            {row.logos.map((logo) => (
              <div key={logo} className="flex items-center justify-center py-2">
                <img src={logo} alt="" className="h-auto w-full max-w-[112px] object-contain xl:max-w-[130px]" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <button className="group mt-8 h-[48px] min-w-[170px] overflow-hidden rounded-lg bg-[#f06c30] text-[16px] font-semibold text-white shadow-[0_18px_44px_rgba(240,108,48,0.22)] transition-colors hover:bg-[rgb(244_152_110)] sm:min-w-[188px]">
        <span className="flex h-[96px] flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-[48px]">
          <span className="flex h-[48px] items-center justify-center px-6">
            {solution.cta}
          </span>
          <span className="flex h-[48px] items-center justify-center rounded-[8px] border-2 border-[#71717a] bg-[#a1a1aa] px-6 text-[16px] font-bold text-[#374151]">
            Let's go!
          </span>
        </span>
      </button>
    </div>
  </div>
);

const ProductSolutionsSection = () => {
  const sectionRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const panels = [leftPanelRef.current, rightPanelRef.current];
      const contents = panels.map((panel) => panel.querySelector('.product-solution-content'));

      gsap.set(panels, {
        width: '20vw',
        height: '50vh',
      });
      gsap.set(contents, { opacity: 0 });
      gsap.set(titleRef.current, { opacity: 1 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 5%',
          end: '+=200%',
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .fromTo(
          panels,
          { width: '20vw', height: '50vh' },
          { width: '48%', height: '600px', ease: 'power2.inOut', duration: 1 },
          '<'
        )
        .fromTo(
          titleRef.current,
          { opacity: 1 },
          { opacity: 0, duration: 0.5, ease: 'power2.inOut' },
          '<0.2'
        )
        .fromTo(
          contents,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'power2.inOut' },
          '<0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} className="hidden overflow-hidden bg-white pb-20 md:block">
        <div className="relative mx-auto my-8 flex h-[620px] items-center justify-between gap-0 overflow-hidden bg-white px-3 py-3">
          <ProductSolutionPanel
            solution={productSolutions[0]}
            panelRef={leftPanelRef}
            contentClassName="product-solution-content"
            style={{ width: '20vw', height: '50vh' }}
          />

          <div
            ref={titleRef}
            className="absolute inset-0 flex items-center justify-center text-[56px] text-black font-normal pointer-events-none"
          >
            Product Solutions
          </div>

          <ProductSolutionPanel
            solution={productSolutions[1]}
            panelRef={rightPanelRef}
            contentClassName="product-solution-content"
            style={{ width: '20vw', height: '50vh' }}
          />
        </div>
      </section>

      <section className="block bg-white md:hidden">
        <div className="flex flex-col gap-8 overflow-hidden px-6 py-8">
          <div className="flex items-center justify-center text-[32px] text-black mb-4">
            Product Solutions
          </div>
          {productSolutions.map((solution) => (
            <ProductSolutionPanel
              key={solution.title}
              solution={solution}
              compact
              contentClassName="opacity-100"
            />
          ))}
        </div>
      </section>
    </>
  );
};

const FreightFeaturesSection = () => {
  const sectionRef = useRef(null);
  const topRowRef = useRef(null);
  const bottomRowRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topRowRef.current,
        { xPercent: 0 },
        {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        bottomRowRef.current,
        { xPercent: -18 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-white py-10 md:py-14">
      <div
        className="flex flex-col gap-10 md:gap-14"
        style={{
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        }}
      >
        <div ref={topRowRef} className="flex w-max items-center gap-20 md:gap-[122px] will-change-transform">
          {featureRows[0].map((feature, index) => (
            <p
              key={`${feature}-${index}`}
              className="w-[220px] shrink-0 text-center text-[22px] font-normal leading-[1.45] text-[#2b2b2b] md:w-[300px] md:text-[28px]"
            >
              {feature}
            </p>
          ))}
        </div>

        <div ref={bottomRowRef} className="flex w-max items-center gap-20 md:gap-[122px] will-change-transform">
          {featureRows[1].map((feature, index) => (
            <p
              key={`${feature}-${index}`}
              className="w-[260px] shrink-0 text-center text-[22px] font-normal leading-[1.45] text-[#2b2b2b] md:w-[360px] md:text-[28px]"
            >
              {feature}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pentakuhl = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden overflow-y-hidden bg-black font-sans">
      <Navbar />

      <img
        src="/images/sidelabel.png"
        alt="Penta Freight"
        className="fixed left-0 top-1/2 z-40 hidden h-[170px] w-[37px] -translate-y-1/2 object-fill md:block"
      />

      <section className="relative min-h-[100svh] w-full overflow-hidden pt-[64px] lg:pt-[52px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/pentakuhl.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex min-h-[calc(100svh-64px)] items-center justify-center px-5 sm:px-6 md:px-12 lg:min-h-[calc(100vh-52px)]">
          <div className="w-full max-w-[1080px] text-white">
            <h1 className="mx-auto max-w-[980px] text-center text-[34px] font-light leading-[1.2] tracking-normal sm:text-[40px] md:text-[58px] lg:text-[66px]">
              Ensuring Safe Transport for
              <br className="hidden md:block" />
              Temperature-Sensitive Products
            </h1>

            <div className="mt-10 flex flex-col gap-8 border-t border-white/75 pt-8 md:mt-16 md:flex-row md:items-start md:justify-between md:pt-9">
              <p className="max-w-[610px] text-[19px] font-normal leading-[1.55] text-white sm:text-[22px] md:text-[28px]">
                Explore our frequently asked questions to gain clarity
                about Penta Kuhl's services and features
              </p>

              <button className="group inline-flex h-[60px] w-[150px] items-center justify-center gap-4 self-start rounded-[4px] bg-[#f06c30] px-7 text-[17px] font-semibold text-white transition-colors hover:bg-[rgb(244_152_110)] focus:outline-none focus:ring-2 focus:ring-white/70">
                Explore
                <svg
                  className="h-5 w-5 transition-transform group-hover:translate-y-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="pentakuhl-writeup" className="overflow-hidden bg-white">
        <div className="mx-auto flex w-[90%] flex-col items-center justify-between gap-6 py-10 text-gray-800 sm:gap-8 md:w-[72%] md:flex-row md:gap-16 lg:w-[60%] lg:gap-32 lg:py-20">
          <div className="flex basis-[70%] flex-col items-center md:items-start">
            <h2 className="py-3 text-[#f06c30] font-bold text-xl">
              ABOUT
            </h2>
            <span className="left-0 w-[110px] border-t-[3px] border-[#f06c30]" />
            <p className="text-[#f06c30] py-2 text-xl font-bold">
              PENTA KUHL
            </p>
          </div>

          <div className="flex">
            <p className="px-0 text-center text-[18px] font-light leading-relaxed text-[#425462] md:p-0 md:text-start md:text-[20px]">
              At <span className="font-bold">Pentakuhl</span> , we specialize in providing durable, effective packaging
              solutions that maintain temperature <span className="font-bold">stability</span> during transit, <span className="font-bold">protecting</span>
              your valuable products. Our innovative designs cater to various
              industries, including pharmaceuticals, food, and biotechnology.
            </p>
          </div>
        </div>
      </section>

      <section
        className="bg-[#425462] px-5 py-10 sm:px-7 md:py-20 lg:px-0"
        style={{
          backgroundImage: "url('/images/biothermalBg.png')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-around">
          <div className="mb-4 flex items-center justify-center rounded-xl bg-white px-6 pt-5 sm:px-8">
            <img
              src="/images/biothermal.png"
              alt="Pelican BioThermal"
              className="mb-4 h-24 rounded-lg object-contain sm:h-32"
            />
          </div>

          <div className="text-start">
            <h2 className="text-center text-[22px] font-normal leading-tight text-white sm:text-[24px] md:text-[32px]">
              Authorized Distributors for Pelican BioThermal<sup>tm</sup> Products
            </h2>

            <div className="flex justify-center mt-4">
              <a
                href="https://www.pelibiothermal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-[48px] min-w-[188px] items-center justify-center overflow-hidden rounded-lg bg-[#f06c30] px-6 text-center text-white transition-colors hover:bg-[rgb(244_152_110)]"
              >
                <span className="font-semibold text-[18px]">Read more</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductSolutionsSection />

      <SeriesGuide />

      <FreightFeaturesSection />

      <div className="bg-white px-5 py-16 sm:px-6 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <FAQSection
            faqs={pentakuhlFaqs}
            title="Frequently Asked "
            accentTitle="Questions"
            description="Explore our frequently asked questions to gain clarity about Penta Kuhl’s services and features."
            className="w-full"
          />
        </div>
      </div>

      <FixedImageCTA
        imageSrc="/images/bgImage2.jpeg"
        title="Protecting What Matters Most"
        description="Get in touch to ensure safe and temperature-stable transit for your sensitive products."
      />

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
                    className="text-sm text-[#666666] font-normal leading-relaxed mb-2.5 max-w-[260px] hover:text-[#f06c30] transition-colors block"
                  >
                    {lastOffice.address}
                  </a>

                  <p className="text-sm text-[#666] font-normal">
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

export default Pentakuhl;

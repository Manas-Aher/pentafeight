import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import { indiaOffices } from '../data/offices';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_CONTENT = {
  eyebrow: 'ABOUT US',
  title: 'PENTA FREIGHT',
  description: (
    <>
      Penta Freight provides reliable{' '}
      <span className="font-bold text-[#485c6f]">logistics solutions</span>, specializing in
      temperature-sensitive shipments. We ensure safe,{' '}
      <span className="font-bold text-[#485c6f]">on-time delivery</span> worldwide. Trust us for
      seamless supply chain management.
    </>
  ),
};

const WHY_US_FEATURES = [
  {
    title: 'Comprehensive Solutions',
    image: '/images/icons/setting.png',
    description:
      'Full-spectrum logistics services including air, sea, and multimodal transport for seamless handling of your cargo.',
  },
  {
    title: 'Expertise and Experience',
    image: '/images/icons/expert.png',
    description:
      'Over 30+ years of experience with skilled customs agents ensuring accurate clearance and secure delivery.',
  },
  {
    title: 'State-of-the-Art Facilities',
    image: '/images/icons/bus.png',
    description:
      'Advanced transit warehouse with specialized storage and a fleet of reefer and general trucks for efficient nationwide transport.',
  },
];

const ACHIEVEMENTS = [
  {
    value: 7,
    suffix: '+',
    label: 'Strategic Domestic Offices',
  },
  {
    text: 'USA',
    label: 'Global presence',
  },
  {
    value: 200,
    suffix: '+',
    label: 'Logistics Experts',
  },
  {
    value: 50,
    suffix: '+',
    label: 'Awards & Accolades',
  },
];

const TESTIMONIALS = [
  {
    brand: 'Lufthansa Cargo',
    brandTone: 'text-[#ffcf00]',
    tagline: 'Networking the world.',
    quote:
      'Penta Freight India was founded 25 years ago and has been a highly valued and reliable partner of Lufthansa Cargo since then. We know that they always stand by their commitment, which makes a meaningful difference to our business. Their continuous high focus on customer service and their strive towards individual solutions are key to staying dynamic and competitive in the market. Penta Freight is a pioneer in various ways: They were amongst the first forwarders to become our Premium Partner and so far they are the only one in India....',
    name: 'Frank Naeve',
    role: 'Vice President Asia Pacific',
  },
  {
    brand: 'SUN PHARMA',
    brandTone: 'text-black',
    accent: 'bg-[#f28a2e]',
    quote:
      "We highly regard Penta Freight's professionalism and knowledge in the freight field.  Their team takes the work load and worry off our shoulders. For about two decades we have been satisfied by the flexible, reliable and trustworthy service and excellent quality of work. One key feature that Penta Freight portrays is that they understand our needs and put their best efforts in making thing possible. They have continued to innovate and change with the freight industry....",
    name: 'Makarand Sane',
    role: 'General Manager Head - Export Logistics',
  },
  {
    brand: 'Watson Pharmaceuticals',
    brandTone: 'text-[#1686bd]',
    quote:
      "Penta Freight has been one of our export LSP’s for several years and our experience with them has been consistently good. Besides having strong relationships with airlines to obtain competitive rates, Penta Freight has the ability to get things done in a compliant manner. In addition, an excellent service level and professional relationship was maintained throughout the course of export operations. Best wishes for all success.",
    name: 'Ryan Veigas',
    role: 'Vice President - Supply Chain & Procurement',
  },
  {
    brand: 'Lufthansa Cargo',
    brandTone: 'text-[#ffcf00]',
    tagline: 'Networking the world.',
    quote:
      'Penta Freight India was founded 25 years ago and has been a highly valued and reliable partner of Lufthansa Cargo since then. We know that they always stand by their commitment, which makes a meaningful difference to our business. Their continuous high focus on customer service and their strive towards individual solutions are key to staying dynamic and competitive in the market. Penta Freight is a pioneer in various ways: They were amongst the first forwarders to become our Premium Partner and so far they are the only one in India.... ',
    name: 'Frank Naeve',
    role: 'Vice President Asia Pacific',
  },
];

const CERTIFICATIONS = [
  { name: 'Pharma Aero', image: '/images/pharmaAero.png' },
  { name: 'Indo Italian Chamber', image: '/images/indoItalian.png' },
  { name: 'WCA Inter Global', image: '/images/wca.png' },
  { name: 'GDP Certified', image: '/images/gdp.png' },
  { name: 'ACAAI', image: '/images/acaai.png' },
  { name: 'FFAI', image: '/images/ffai.png' },
  { name: 'FIATA', image: '/images/fiata.png' },
  { name: 'IATA', image: '/images/iata.png' },
  { name: 'ISO', image: '/images/iso.png' },
  { name: 'AEO', image: '/images/aeo.png' },
];

const AWARDS = [
  {
    name: 'Emirates SkyCargo',
    image: '/images/emirates.png',
    description: 'Top Cargo Agents, 2016/17\nTop Cargo Agents, 2005/06',
  },
  {
    name: 'Delta Air Lines',
    image: '/images/delta.png',
    description: 'Top Revenue Performance,\n2002',
  },
  {
    name: 'MASKargo',
    image: '/images/maskargo.png',
    description: 'Mega Tonners, 2006/07',
  },
  {
    name: 'Lufthansa Cargo',
    image: '/images/lufthansa.png',
    description: 'Top Cargo Agent,\n2005/06',
  },
  {
    name: 'Air France',
    image: '/images/airfrance.png',
    description: 'Meritorious Performance,\n1999/2000',
  },
  {
    name: 'Finnair Cargo',
    image: '/images/finnair.png',
    description: 'Top Performance, 2008\nTop Performance, 2007',
  },
  {
    name: 'IAG Cargo',
    image: '/images/iag.png',
    description: 'Significant Support and\nContribution, 2007',
  },
  {
    name: 'STAT Trade Times',
    image: '/images/stat.png',
    description: 'International Award for\nExcellence in Air Cargo,\nRegion India - Winner, 2018',
  },
  {
    name: 'British Airways',
    image: '/images/british.png',
    description: 'Valued Cargo Partner\nRecognition',
  },
  {
    name: 'Qatar Airways Cargo',
    image: '/images/qatar.png',
    description: 'Outstanding Cargo Support\nRecognition',
  },
  {
    name: 'Singapore Airlines Cargo',
    image: '/images/singapore.png',
    description: 'Excellence in Cargo\nPerformance',
  },
  {
    name: 'Swiss WorldCargo',
    image: '/images/swiss.png',
    description: 'Reliable Logistics Partner\nRecognition',
  },
  {
    name: 'Turkish Cargo',
    image: '/images/turkish.png',
    description: 'Cargo Performance\nRecognition',
  },
  {
    name: 'CONCOR',
    image: '/images/concor_files/13-B-Kz7232.png',
    description: 'CONCOR Exim Star,\n2003/04',
  },
];

const SERVICES = [
  {
    title: 'Air Freight',
    image: '/images/stack1.png',
    contentSide: 'right',
    description: [
      "We are India's leading air freight forwarder, offering complete import and export logistics. Our volume advantage ensures competitive pricing and guaranteed space.",
      'Our expert route planners optimize transit, carrier selection, and cargo handling. We reduce costs and transit time with on-demand pickup, drop-off, and warehousing.',
    ],
    highlights: ['Speed', 'Efficiency', 'Reliability', 'Affordability'],
  },
  {
    title: 'Sea Freight',
    image: '/images/stack2.png',
    contentSide: 'left',
    description: [
      'We offer global sea freight services via top shipping lines. Our team understands your products, transit needs, and budget.',
      'With decades of experience, we plan, monitor, and manage shipments, ensuring compliance.',
      'We provide flexible FCL scheduling and cost-efficient LCL options. On-demand pickup, drop-off, and warehousing help cut costs and transit time.',
    ],
    highlights: ['Flexibility', 'Cost-Effective', 'Scalability', 'Expertise'],
  },
  {
    title: 'Multi Modal Transport',
    image: '/images/stack3.png',
    contentSide: 'right',
    description: [
      'Every shipment is unique, so we offer multiple affordable transport options across air, sea, and road.',
      'Our tailored solutions enable real-time cargo tracking and streamline your supply chain through one point of contact.',
    ],
    highlights: ['Integration', 'Efficiency', 'Visibility', 'Convenience'],
  },
  {
    title: 'Project Cargo',
    image: '/images/stack4.png',
    contentSide: 'left',
    description: [
      'We understand the precise needs of customers and shipping lines, ensuring cargo is stuffed, lashed, and choked to specifications.',
      'We handle logistics, clearance, and oversized or breakbulk cargo with expertise.',
      'We transport over-dimensional cargo using open tops, flat racks, and flatbeds.',
    ],
    highlights: ['Precision', 'Expertise', 'Oversized', 'Security'],
  },
  {
    title: 'Custom Broking',
    image: '/images/stack5.jpg',
    contentSide: 'right',
    description: [
      'Our licensed customs agents know domestic and international regulations.',
      'With 30+ years of experience, we have strong ties with authorities and handle all clearance challenges.',
      'We ensure smooth, timely, and transparent cargo clearance. Our experts get your documentation right the first time.',
    ],
    highlights: ['Compliance', 'Accuracy', 'Documentation', 'Clearance'],
  },
  {
    title: 'Warehousing',
    image: '/images/stack6.png',
    contentSide: 'left',
    description: [
      'Secure warehousing support gives your cargo dependable storage, handling, and distribution flexibility.',
      'We connect storage, inventory movement, and transport planning to keep operations predictable.',
    ],
    highlights: ['Storage', 'Handling', 'Security', 'Distribution'],
  },
];

const SectionLabel = ({ eyebrow, title }) => (
  <div className="flex flex-col items-center text-center">
    <h2 className="py-3 text-[18px] font-bold uppercase tracking-normal text-[#f06c30]">
      {eyebrow}
    </h2>
    <span className="my-2 block w-[150px] border-t-[3px] border-[#f06c30]" />
    <p className="py-2 text-[18px] font-bold uppercase tracking-normal text-[#f06c30]">
      {title}
    </p>
  </div>
);

const HomeAboutSection = () => (
  <section className="bg-white font-sans">
    <div
      className="relative min-h-[560px] w-full overflow-hidden bg-cover bg-center sm:min-h-[620px] md:min-h-[810px]"
      style={{ backgroundImage: "url('/images/plane.jpg')" }}
    >
      <img
        src="/images/whiteBg.png"
        alt=""
        className="pointer-events-none absolute left-0 top-0 z-10 h-[200%] w-full object-fill md:inset-0 md:h-full md:object-cover md:object-top"
        aria-hidden="true"
      />

      <section id="home-about" className="relative z-20 overflow-hidden bg-transparent">
        <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-0 px-5 pt-10 sm:px-7 md:grid-cols-[190px_1fr] md:gap-14 md:pt-12">
          <SectionLabel eyebrow={ABOUT_CONTENT.eyebrow} title={ABOUT_CONTENT.title} />

          <p className="max-w-[760px] text-center text-[18px] font-light leading-[1.65] text-[#53677a] sm:text-[22px] md:text-left md:text-[23px] lg:text-[25px]">
            {ABOUT_CONTENT.description}
          </p>
        </div>
      </section>
    </div>
  </section>
);

const PhilosophySection = () => {
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const counters = ACHIEVEMENTS.map((achievement, index) => ({
        achievement,
        element: numberRefs.current[index],
      })).filter(({ achievement, element }) => achievement.value && element);

      counters.forEach(({ achievement, element }) => {
        element.textContent = `0${achievement.suffix}`;
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        once: true,
        onEnter: () => {
          counters.forEach(({ achievement, element }) => {
            const counter = { value: 0 };

            gsap.to(counter, {
              value: achievement.value,
              duration: 1.8,
              ease: 'power3.out',
              onUpdate: () => {
                element.textContent = `${Math.round(counter.value)}${achievement.suffix}`;
              },
              onComplete: () => {
                element.textContent = `${achievement.value}${achievement.suffix}`;
              },
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#425462] px-5 py-14 sm:px-7 md:py-20 lg:px-0 lg:py-24"
      style={{
        backgroundImage: "url('/images/biothermalBg.png')",
        backgroundPosition: 'top',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 md:grid-cols-[38%_62%] md:gap-8 lg:grid-cols-[42%_58%] lg:gap-10">
        <div className="max-w-[560px] md:pl-4">
          <h2 className="mb-8 text-[32px] font-bold leading-tight text-[#ff7b34] sm:text-[36px] md:text-[38px] lg:text-[44px]">
            Our Achievements
          </h2>

          <p className="max-w-[590px] text-[18px] font-bold leading-[1.65] text-white md:text-[19px]">
            Over 31+ years of excellence, trusted globally, delivering reliable logistics
            solutions with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-20 gap-y-16 sm:grid-cols-2">
          {ACHIEVEMENTS.map((achievement, index) => (
            <div key={achievement.label}>
              <div
                ref={(element) => {
                  numberRefs.current[index] = element;
                }}
                className="mb-5 text-[50px] font-bold leading-none tracking-normal text-white sm:text-[58px] md:text-[56px] lg:text-[68px]"
              >
                {achievement.text || `0${achievement.suffix}`}
              </div>

              <p className="text-[23px] font-bold leading-tight text-white sm:text-[26px] md:text-[24px] lg:text-[29px]">
                {achievement.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceStackCard = ({ service, compact = false }) => {
  const isContentLeft = service.contentSide === 'left';

  return (
    <article
      className={`service-stack-card relative overflow-hidden rounded-[34px] bg-white shadow-[0_24px_64px_rgba(15,23,42,0.08)] ${
        compact ? 'mb-8 min-h-[560px] md:min-h-[600px]' : 'h-[625px] w-[92vw] max-w-[1490px]'
      }`}
    >
      <img
        src={service.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        aria-hidden="true"
      />

      <div
        className={`relative z-10 flex h-full min-h-[560px] w-full flex-col justify-center px-5 py-10 text-left sm:px-8 md:min-h-full md:w-[58%] md:px-[56px] md:py-12 lg:w-[50%] lg:px-[105px] lg:py-14 ${
          isContentLeft ? 'mr-auto' : 'ml-auto'
        }`}
      >
      <h3 className="mb-7 text-[30px] font-normal leading-tight text-black sm:text-[34px] md:mb-8 md:text-[36px] lg:mb-10 lg:text-[42px]">
        {service.title}
      </h3>

      <div className="max-w-[530px] space-y-4 text-[16px] font-normal leading-[1.55] text-black sm:text-[18px] md:text-[17px] lg:space-y-5 lg:text-[19px]">
        {service.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-9 grid max-w-[560px] grid-cols-2 gap-x-5 gap-y-4 text-[16px] font-normal text-black sm:text-[18px] md:grid-cols-2 md:text-[17px] lg:mt-12 lg:grid-cols-4 lg:gap-x-10 lg:text-[18px]">
        {service.highlights.map((highlight) => (
          <span key={highlight}>{highlight}</span>
        ))}
      </div>

      <button className="group mt-9 h-[47px] w-[170px] overflow-hidden rounded-[8px] bg-[#ff7834] text-[16px] font-bold text-white transition-colors hover:bg-[#f06c30] focus:outline-none focus:ring-2 focus:ring-[#ff7834]/40 sm:w-[188px] sm:text-[18px] lg:mt-12">
        <span className="flex h-[94px] flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-[47px]">
          <span className="flex h-[47px] items-center justify-center">Read More</span>
          <span className="flex h-[47px] items-center justify-center rounded-[8px] border-2 border-[#71717a] bg-[#a1a1aa] text-[#374151]">
            Let's go!
          </span>
        </span>
      </button>
    </div>
  </article>
  );
};

const ServicesStackSection = () => {
  return (
    <section className="relative bg-white px-5 py-14 sm:px-6 md:px-0 md:py-20">
      <div className="relative mx-auto w-full max-w-[1490px]">
        <div className="relative z-10 grid items-start gap-8 md:px-10 lg:grid-cols-[1fr_minmax(320px,560px)] lg:px-0">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-2 w-2 rounded-full bg-black" />
              <span className="rounded-full border border-[#efefef] px-5 py-2 text-[20px] font-normal leading-none text-black shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:px-7 sm:text-[24px]">
                Services
              </span>
            </div>

            <h2 className="text-[32px] font-normal leading-[1.35] text-black sm:text-[38px] md:text-[42px] lg:text-[46px]">
              Seamless Solutions for
              <span className="mt-2 block text-[#9b9b9b]">Every Logistics Need</span>
            </h2>
          </div>

          <p className="pt-2 text-[17px] font-normal leading-[1.45] text-[#151515] sm:text-[20px] lg:pt-[74px]">
            Tailored logistics solutions for timely, cost-effective deliveries across air, sea, and
            multimodal transport.
          </p>
        </div>

        <div className="mt-14 hidden lg:block">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              className="sticky top-[12vh] mb-[22vh] flex justify-center lg:mb-[28vh]"
              style={{ zIndex: index + 1 }}
            >
              <ServiceStackCard service={service} />
            </div>
          ))}
        </div>

        <div className="block lg:hidden md:px-10">
          {SERVICES.map((service) => (
            <ServiceStackCard key={service.title} service={service} compact />
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUsSection = () => (
  <section className="mx-auto max-w-[1200px] bg-white px-5 py-16 font-sans sm:px-6 md:py-20">
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-[300px_1fr]">
      <div>
        <div className="mb-8 flex items-center gap-4">
          <span className="h-2 w-2 rounded-full bg-black" />
          <span className="rounded-full border border-[#efefef] px-5 py-2 text-[20px] font-normal leading-none text-black shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:px-7 sm:text-[24px]">
            Why us
          </span>
        </div>

        <h2 className="text-[32px] font-normal leading-[1.35] text-black sm:text-[36px] md:text-[46px]">
          Why choose
          <span className="mt-2 block text-[#9b9b9b]">Penta Freight.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">
        {WHY_US_FEATURES.map((feature) => (
          <article key={feature.title} className="max-w-[330px] md:px-4 md:py-6 lg:px-10 lg:py-10">
            <img
              src={feature.image}
              alt=""
              className="mb-7 h-[74px] w-[74px] object-contain"
              aria-hidden="true"
            />

            <h3 className="mb-3 text-[20px] font-normal leading-tight text-black md:text-[25px]">
              {feature.title}
            </h3>

            <p className="text-[16px] font-normal leading-[1.5] text-[#9b9b9b]">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const CertificationsSection = () => {
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    if (!trackRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 26,
        ease: 'none',
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const certificationLoop = [...CERTIFICATIONS, ...CERTIFICATIONS];

  return (
    <section
      className="overflow-hidden bg-[#516879] py-16 font-sans md:py-20 lg:py-24"
      style={{
        backgroundImage: "url('/images/biothermalBg.png')",
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 text-center">
        <h2 className="text-[32px] font-bold leading-tight text-[#ff7834] sm:text-[36px] lg:text-[44px]">
          Certifications
        </h2>

        <p className="mx-auto mt-7 max-w-[760px] text-[18px] font-bold leading-[1.5] text-white md:text-[20px]">
          Certified excellence, ensuring compliance, quality, and global logistics reliability.
        </p>
      </div>

      <div className="mt-14 overflow-hidden">
        <div ref={trackRef} className="flex w-max gap-5 will-change-transform md:gap-6">
          {certificationLoop.map((certification, index) => (
            <article
              key={`${certification.name}-${index}`}
              className="flex h-[220px] w-[220px] shrink-0 items-center justify-center rounded-[18px] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.12)] md:h-[270px] md:w-[270px] lg:h-[322px] lg:w-[313px]"
            >
              <img
                src={certification.image}
                alt={certification.name}
                className="max-h-[72%] max-w-[82%] object-contain"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const AwardsSection = () => {
  const gridRef = useRef(null);
  const highlightRef = useRef(null);

  const moveHighlight = (card) => {
    if (!gridRef.current || !highlightRef.current || !card) return;

    const gridRect = gridRef.current.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    gsap.to(highlightRef.current, {
      x: cardRect.left - gridRect.left,
      y: cardRect.top - gridRect.top,
      width: cardRect.width,
      height: cardRect.height,
      opacity: 1,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  return (
    <section className="bg-white px-5 py-16 font-sans sm:px-6 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 max-w-[870px] md:mb-16">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-black" />
            <span className="rounded-full border border-[#efefef] px-5 py-2 text-[20px] font-normal leading-none text-black shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:px-7 sm:text-[24px]">
              Awards
            </span>
          </div>

          <h2 className="text-[32px] font-normal leading-[1.35] text-black sm:text-[38px] md:text-[42px] lg:text-[46px]">
            Proudly Recognized with Prestigious
            <span className="mt-2 block text-[#9b9b9b]">Awards and Accolades.</span>
          </h2>
        </div>

        <div
          ref={gridRef}
          onMouseLeave={() => {
            gsap.to(highlightRef.current, {
              opacity: 0,
              duration: 0.25,
              ease: 'power2.out',
            });
          }}
          className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div
            ref={highlightRef}
            className="pointer-events-none absolute left-0 top-0 z-0 rounded-[30px] border-[10px] border-[#f1f1f1] opacity-0 shadow-[0_24px_50px_rgba(15,23,42,0.08)]"
          />

          {AWARDS.map((award) => (
            <article
              key={award.name}
              onMouseEnter={(event) => moveHighlight(event.currentTarget)}
              className="relative z-10 flex min-h-[260px] flex-col justify-between rounded-[16px] bg-white px-6 py-8 shadow-[0_18px_45px_rgba(15,23,42,0.10)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[282px] md:min-h-[300px] md:px-8 lg:px-10 lg:py-11"
            >
              <div className="flex min-h-[120px] items-center justify-center">
                <img
                  src={award.image}
                  alt={award.name}
                  className="max-h-[120px] max-w-[210px] object-contain"
                />
              </div>

              <p className="whitespace-pre-line text-[17px] font-normal leading-[1.45] text-black">
                {award.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const GlobalFootprintSection = () => (
  <section
    className="flex min-h-[70vh] overflow-hidden bg-[#516879] px-5 py-12 font-sans sm:px-6 md:min-h-screen md:py-12"
    style={{
      backgroundImage: "url('/images/biothermalBg.png')",
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
    }}
  >
    <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col items-center justify-center text-center">
      <h2 className="text-[32px] font-bold leading-tight text-[#ff7834] sm:text-[36px] md:text-[44px]">
        Our Global Footprint
      </h2>

      <div className="mt-8 flex w-full flex-1 items-center justify-center md:mt-10">
        <img
          src="/images/map.webp"
          alt="Penta Freight global footprint map"
          className="max-h-[560px] w-full object-contain md:max-h-[calc(100vh-150px)]"
        />
      </div>
    </div>
  </section>
);

const TestimonialLogo = ({ testimonial }) => (
  <div className="mb-9 flex min-h-[70px] items-center justify-center">
    <img
      src={
        testimonial.brand.includes('Lufthansa')
          ? '/images/luthansa.png'
          : testimonial.brand.includes('SUN')
            ? '/images/sunPharma.png'
            : '/images/watson.png'
      }
      alt={testimonial.brand}
      className="max-h-[62px] max-w-[220px] object-contain"
    />
  </div>
);

const TestimonialCard = ({ testimonial }) => (
  <article className="w-full max-w-[320px] rounded-[18px] bg-white px-6 py-9 text-center font-sans shadow-[0_22px_70px_rgba(15,23,42,0.10)] sm:px-8 sm:py-10 md:max-w-[300px]">
    <TestimonialLogo testimonial={testimonial} />

    <p className="text-[16px] font-normal leading-[1.5] text-[#808080]">
      &ldquo;{testimonial.quote}&rdquo;
    </p>

    <div className="mt-8">
      <h3 className="text-[25px] font-normal leading-tight text-black">{testimonial.name}</h3>
      <p className="mt-2 text-[19px] font-normal leading-[1.45] text-[#808080]">
        {testimonial.role}
      </p>
    </div>
  </article>
);

const ReviewsSection = () => {
  const sectionRef = useRef(null);
  const leftColumnRef = useRef(null);
  const introContentRef = useRef(null);
  const [isReviewsDesktop, setIsReviewsDesktop] = useState(false);

  useEffect(() => {
    const updateScreenMode = () => {
      setIsReviewsDesktop(window.innerWidth >= 1024);
    };

    updateScreenMode();
    window.addEventListener('resize', updateScreenMode);

    return () => window.removeEventListener('resize', updateScreenMode);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !leftColumnRef.current || !isReviewsDesktop) {
      gsap.set(leftColumnRef.current, { clearProps: 'all' });
      return undefined;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: leftColumnRef.current,
        start: 'center center',
        endTrigger: sectionRef.current,
        end: 'bottom bottom',
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isReviewsDesktop]);

  return (
    <section ref={sectionRef} className="relative bg-white px-5 sm:px-6 lg:min-h-[240vh] lg:px-0">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[42%_58%] lg:items-start">
        <div ref={leftColumnRef} className="z-10 flex min-h-[auto] items-center overflow-hidden py-16 lg:min-h-screen lg:py-0 lg:pl-4">
          <div ref={introContentRef} className="max-w-[590px]">
            <div className="mb-10 flex items-center gap-4">
              <span className="h-2 w-2 rounded-full bg-black" />
              <span className="rounded-full border border-[#efefef] px-5 py-2 text-[20px] font-normal leading-none text-black shadow-[0_6px_24px_rgba(15,23,42,0.03)] sm:px-7 sm:text-[24px]">
                Reviews
              </span>
            </div>

            <h2 className="text-[32px] font-normal leading-[1.35] text-black sm:text-[38px] md:text-[42px] lg:text-[46px]">
              Hear From Our Satisfied
              <span className="mt-3 block text-[#9b9b9b]">Clients Worldwide.</span>
            </h2>

            <p className="mt-5 max-w-[500px] text-[17px] font-normal leading-[1.5] text-black sm:text-[20px]">
              Explore what industry leaders and long-term partners say about our commitment to
              excellence and innovation.
            </p>
          </div>
        </div>

        <div className="relative hidden lg:mr-22 lg:block">
          <div className="grid grid-cols-2 pt-[10vh]">
            <div className="flex flex-col items-center gap-24">
              <TestimonialCard testimonial={TESTIMONIALS[0]} />
              <TestimonialCard testimonial={TESTIMONIALS[2]} />
            </div>

            <div className="flex flex-col items-center gap-24 pt-[28vh]">
              <TestimonialCard testimonial={TESTIMONIALS[1]} />
              <TestimonialCard testimonial={TESTIMONIALS[3]} />
            </div>
          </div>
        </div>

        <div className="grid justify-items-center gap-8 pb-16 sm:grid-cols-2 lg:hidden">
          {TESTIMONIALS.map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.brand}-${testimonial.name}-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

const HomepageOfficesSection = () => (
  <div
    className="relative isolate mt-20 w-full overflow-hidden bg-white pt-12 md:mt-36 md:pt-16"
    style={{
      fontFamily:
        'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    }}
  >
    <img
      src="/images/bgImage.svg"
      alt=""
      className="pointer-events-none absolute bottom-0 left-0 z-[-1] hidden h-[150%] w-[55%] object-contain object-left-bottom opacity-20 sm:block"
    />

    <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 md:px-12">
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 text-left sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-24">
        <motion.div
          className="flex flex-col pr-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="mb-4 text-[28px] font-normal leading-tight tracking-tight text-black sm:text-[30px]">
            Our{' '}
            <span
              className="text-[#f06c30]"
              style={{
                fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
                fontWeight: 'normal',
              }}
            >
              India
            </span>{' '}
            Offices
          </h1>
          <p className="max-w-[280px] text-sm font-medium leading-relaxed text-black">
            Penta Freight delivers seamless logistics across India, with branches in key cities for
            your convenience.
          </p>
        </motion.div>

        {indiaOffices.slice(0, -1).map((office, index) => (
          <motion.div
            key={office.city}
            className="flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
          >
            <h2 className="mb-3 text-[20px] font-normal text-black">{office.city}</h2>

            <a
              href={office.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2.5 block max-w-[260px] text-sm font-normal leading-relaxed text-[#666666] transition-colors hover:text-[#f06c30]"
            >
              {office.address}
            </a>

            <p className="text-sm font-light text-[#666]">{office.phone}</p>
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
            Our{' '}
            <span
              className="text-[#f06c30]"
              style={{
                fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
                fontWeight: 'normal',
              }}
            >
              USA
            </span>{' '}
            Office
          </h1>
          <p className="max-w-[280px] text-sm font-medium leading-relaxed text-black">
            Penta Freight has expanded its operations globally, beginning with the USA, to offer
            continuous support across continents.
          </p>
        </motion.div>

        {indiaOffices.length > 0 &&
          (() => {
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
                <h2 className="mb-3 text-[20px] font-normal text-black">{lastOffice.city}</h2>

                <a
                  href={lastOffice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-2.5 block max-w-[260px] text-sm font-light leading-relaxed text-[#666] transition-colors hover:text-[#f06c30]"
                >
                  {lastOffice.address}
                </a>

                <p className="text-sm font-light text-[#666]">{lastOffice.phone}</p>
              </motion.div>
            );
          })()}

        <div className="hidden lg:block"></div>
        <div className="hidden lg:block"></div>
      </div>
    </div>

    <footer className="relative z-10 mt-28">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 border-t border-[#e5e5e5] px-5 py-9 text-black sm:px-6 md:flex-row md:items-center md:justify-between md:px-12">
        <p className="text-sm font-normal md:text-[16px]">
          &copy; 2026 Penta Freight. All Rights Reserved
        </p>

        <a
          href="https://www.linkedin.com/company/penta-freight-pvt-ltd-/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Penta Freight on LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8d8d8] bg-white text-black transition-colors hover:border-[#f06c30] hover:text-[#f06c30] md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.94 8.98H3.76V20h3.18V8.98ZM5.35 4C4.31 4 3.5 4.76 3.5 5.73c0 .98.79 1.74 1.81 1.74h.02c1.06 0 1.72-.76 1.72-1.74C7.03 4.76 6.38 4 5.35 4ZM20.5 13.68c0-3.22-1.72-4.72-4.02-4.72-1.85 0-2.68 1.02-3.14 1.74V8.98h-3.18c.04 1.03 0 11.02 0 11.02h3.18v-6.15c0-.33.02-.66.12-.89.26-.66.84-1.34 1.82-1.34 1.29 0 1.8 1.01 1.8 2.48V20h3.18l.24-6.32Z" />
          </svg>
        </a>

        <div className="flex flex-wrap items-center gap-5 text-sm md:gap-6 md:text-[16px]">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-[#f06c30] md:inline-block"></span>
          <a href="/privacy-policy" className="transition-colors hover:text-[#f06c30]">
            Privacy Policy
          </a>
          <span className="h-2 w-2 rounded-full bg-[#cfcfcf]"></span>
          <a href="/terms-and-conditions" className="transition-colors hover:text-[#f06c30]">
            Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
  </div>
);

const Homepage = () => {
  return (
    <div className="w-full overflow-x-hidden bg-white font-sans">
      <Navbar />

      <main>
        <section className="relative min-h-[100svh] w-full overflow-hidden">
          <HeroSection />
        </section>

        <HomeAboutSection />
        <ServicesStackSection />
        <WhyUsSection />
        <PhilosophySection />
        <ReviewsSection />
        <CertificationsSection />
        <AwardsSection />
        <GlobalFootprintSection />
        <HomepageOfficesSection />
      </main>
    </div>
  );
};

export default Homepage;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const seriesData = [
  {
    id: 'series4',
    name: 'SERIES 4',
    temperatureRange: '2°C - 8°C',
    usage: 'Typically used for products that require refrigeration.',
    idealFor: 'Ideal for vaccines, insulin, biologics, and other temperature-sensitive pharmaceuticals.',
  },
  {
    id: 'series22',
    name: 'SERIES 22',
    temperatureRange: '-20°C - -25°C',
    usage: 'Typically used for frozen products that need consistent thermal protection.',
    idealFor: 'Ideal for specialty pharmaceuticals, samples, and frozen biologic shipments.',
  },
  {
    id: 'series20m',
    name: 'SERIES 20M',
    temperatureRange: '-30°C - -40°C',
    usage: 'Typically used for products that require deep-freeze shipping conditions.',
    idealFor: 'Ideal for biologics, clinical trial material, and high-value pharmaceutical cargo.',
  },
  {
    id: 'series50m',
    name: 'SERIES 50M',
    temperatureRange: '-50°C',
    usage: 'Typically used for extreme cold chain products.',
    idealFor: 'Ideal for advanced biologics and special pharmaceuticals.',
  },
];

const SeriesGuide = () => {
  const [activeSeries, setActiveSeries] = useState(seriesData[0]);

  return (
    <section className="bg-white px-5 pb-20 pt-16 font-sans md:px-10 md:pb-[130px] md:pt-[140px]">
      <div className="mx-auto max-w-[1430px]">
        <div className="mb-[52px] text-center">
          <h2 className="text-[32px] font-normal leading-tight text-black sm:text-[34px] md:text-[43px]">
            Series <span className="text-[#9a9a9a]">Guide</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[1120px] text-[16px] font-normal leading-[1.45] text-[#111111] sm:text-[17px] md:text-[20px]">
            This guide outlines temperature-controlled packaging solutions designed for the safe transport and storage of sensitive products, like vaccines and biologics, across various thermal conditions, from refrigerated to deep-freeze.
          </p>
        </div>

        <div className="mx-auto mb-[28px] max-w-[1430px]">
          <div className="overflow-hidden border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
            <div
              className="grid grid-cols-2 md:grid-cols-4"
              onMouseLeave={() => setActiveSeries(seriesData[0])}
            >
              {seriesData.map((series) => (
                <button
                  key={series.id}
                  type="button"
                  onMouseEnter={() => setActiveSeries(series)}
                  onFocus={() => setActiveSeries(series)}
                  className={`min-h-[62px] bg-white px-2 text-center text-[15px] uppercase tracking-normal transition-colors duration-200 sm:text-[18px] md:h-[70px] ${
                    activeSeries.id === series.id
                      ? 'font-bold text-[#f06c30]'
                      : 'font-normal text-[#111111] hover:text-[#f06c30]'
                  }`}
                >
                  {series.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto min-h-[187px] max-w-[1430px] rounded-[4px] border border-[#eeeeee] bg-white px-6 py-8 shadow-[0_2px_5px_rgba(0,0,0,0.12)] md:px-10 md:py-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSeries.id}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 4, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="space-y-3 text-[16px] leading-[1.45] text-[#222222] sm:text-[18px] md:text-[20px]"
            >
              <p>
                <span className="font-bold text-black">Temperature Range:</span>{' '}
                {activeSeries.temperatureRange}
              </p>
              <p>
                <span className="font-bold text-black">Usage &amp; Applications:</span>{' '}
                {activeSeries.usage}
              </p>
              <p>
                <span className="font-bold text-black">Ideal For:</span>{' '}
                {activeSeries.idealFor}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SeriesGuide;

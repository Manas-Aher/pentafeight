import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

const AboutUs = () => {
  const indiaOffices = [
    {
      city: "Mumbai",
      address: "902, 'A' Wing, Times Square, Andheri-Kurla Road, Marol, Andheri (East), Mumbai 400 059",
      phone: "+91 22-6222-6222"
    },
    {
      city: "Ahmedabad",
      address: "D21 The Address, True Value West Gate, SG highway, Ahmedabad 380 009",
      phone: "+91 7940227900"
    },
    {
      city: "Bengaluru",
      address: "205, 2nd floor, Connection point H.A.L Airport Exit Road, Bangalore 560 017",
      phone: "+91 80-4112-5590"
    },
    {
      city: "Chennai",
      address: "Flat no.A1, 1st floor, No 24 Vembali Amman koil Street, Palavanthangal Chennai- 600 114",
      phone: "+91-44-22241462/ 1464"
    },
    {
      city: "Delhi",
      address: "Penta Freight Pvt. Ltd. Khasra No. 10/1/10/2, 11/5/1, No. 4, Samalkha, Old Delhi – Gurgaon Road, Opposite Primary School, New Delhi – 110 037",
      phone: "+91 11-4078-2222"
    },
    {
      city: "Hyderabad",
      address: "G 27 & 28, Cargo Satellite Building, Rajiv Gandhi International Airport, Shamshabad 501 218, Telangana, India",
      phone: "+91 40-2400-4048"
    },
    {
      city: "Kolkata",
      address: "131, Jangalpur Road, near airport, Gate No. 3, Motilal Colony, P.O Rajbari, Kolkata 700 081, West Bengal",
      phone: "+91 33-2514-7089"
    }
  ];

  const usaOffices = [
    {
      city: "Chicago",
      address: "Penta Freight Pvt.Ltd 5100 Newport Dr. Suite 4, Rolling Meadows, IL 60008 USA",
      phone: "+040 234 6559 / +224 434 2154"
    }
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-white pb-20 font-sans md:pb-36">
      {/* Top Navigation */}
      <Navbar />

      {/* Fixed Vertical Side Label */}
      <img
        src="/images/sidelabel.png"
        alt="PentaKÜHL"
        className="fixed left-0 top-1/2 z-40 hidden h-[170px] w-[37px] -translate-y-1/2 object-fill md:block"
      />

      {/* Offices & Locations Grid Section (Centered with custom line illustration backdrop) */}
      <div 
        className="relative isolate mt-[120px] w-full overflow-hidden bg-white pb-20 pt-10 md:mt-[180px] md:pb-36 md:pt-16 lg:mt-[220px]"
        style={{ 
          fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}
      >
        {/* Clean Vector Background Graphic */}
        <img 
          src="/images/bgImage.svg" 
          alt="" 
          className="pointer-events-none absolute bottom-0 left-0 z-[-1] hidden h-[150%] w-[55%] object-contain object-left-bottom opacity-20 sm:block" 
        />
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-24">
            
            {/* Row 1, Col 1: India Offices Header */}
            <motion.div 
              className="flex flex-col pr-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="mb-4 text-[28px] font-normal leading-tight tracking-tight text-black sm:text-[30px]">
                Our <span className="text-[#f06c30]" style={{ fontFamily: '"Comic Sans MS", "Comic Sans", cursive', fontWeight: 'normal' }}>India</span> Offices
              </h1>
              <p className="text-sm text-black font-medium leading-relaxed max-w-[280px]">
                Penta Freight delivers seamless logistics across India, with branches in key cities for your convenience.
              </p>
            </motion.div>

            {/* Row 1 & 2: India Offices Header & All Cards combined in one loop */}
            {indiaOffices.map((office, idx) => (
              <motion.div 
                key={office.city}
                className="flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
              >
                <h2 className="text-[20px] font-normal text-black mb-3">
                  {office.city}
                </h2>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=Penta+Freight+Private+Limited+${encodeURIComponent(office.city + ' ' + office.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#666666] font-light leading-relaxed mb-2.5 max-w-[260px] hover:text-[#f06c30] transition-colors block"
                >
                  {office.address}
                </a>
                <p className="text-sm text-[#666] font-light">
                  {office.phone}
                </p>
              </motion.div>
            ))}

            {/* Row 3, Col 1: USA Office Header */}
            <motion.div 
              className="flex flex-col pr-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <h1 className="mb-4 text-[28px] font-normal leading-tight tracking-tight text-black sm:text-[30px]">
                Our <span className="text-[#f06c30]" style={{ fontFamily: '"Comic Sans MS", "Comic Sans", cursive', fontWeight: 'normal' }}>USA</span> Office
              </h1>
              <p className="text-sm text-black font-medium leading-relaxed max-w-[280px]">
                Penta Freight has expanded its operations globally, beginning with the USA, to offer continuous support across continents.
              </p>
            </motion.div>

            {/* Row 3, Col 2: Chicago */}
            {usaOffices.map((office) => (
              <motion.div 
                key={office.city}
                className="flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <h2 className="text-[20px] font-bold text-black mb-3">
                  {office.city}
                </h2>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=Penta+Freight+Private+Limited+${encodeURIComponent(office.city + ' ' + office.address)}`}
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

            {/* Empty Grid Cells to satisfy the 4-column structure layout */}
            <div className="hidden lg:block"></div>
            <div className="hidden lg:block"></div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

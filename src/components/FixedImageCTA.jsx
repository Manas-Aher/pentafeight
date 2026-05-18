const FixedImageCTA = ({
  title = 'Tailored Logistics for Every Industry',
  description = 'Delivering tailored supply chain solutions to meet the unique needs of industries worldwide.',
  buttonText = 'Contact Us Today',
  imageSrc = '/images/bgImage.jpeg',
  imagePosition = 'center',
  imageAttachment = 'fixed',
  overlayClassName = 'bg-black/60',
  heightClassName = 'min-h-[320px] md:min-h-[360px]',
  className = '',
}) => (
  <section className={`relative w-full overflow-hidden shadow-xl ${heightClassName} ${className}`}>
    <div
      className="absolute inset-0 h-full w-full bg-cover"
      style={{
        backgroundImage: `url('${imageSrc}')`,
        backgroundAttachment: imageAttachment,
        backgroundPosition: imagePosition,
        backgroundSize: 'cover',
      }}
    />

    <div
      className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center md:px-12 ${overlayClassName}`}
      style={{
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <h2 className="mb-4 max-w-[900px] text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-[38px]">
        {title}
      </h2>
      <p className="mb-8 max-w-[700px] text-[15px] font-light leading-relaxed text-white/95 md:text-[17px]">
        {description}
      </p>
      <button className="group relative h-[48px] w-[190px] cursor-pointer overflow-hidden rounded-[8px] bg-[#f06c30] focus:outline-none">
        <span className="flex h-[96px] w-full flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-[48px]">
          <span className="flex h-[48px] w-full items-center justify-center bg-[#f06c30] text-[16px] font-semibold text-white">
            {buttonText}
          </span>
          <span className="flex h-[48px] w-full items-center justify-center rounded-[8px] border-2 border-[#71717a] bg-[#a1a1aa] text-[16px] font-bold text-[#374151]">
            Let's go!
          </span>
        </span>
      </button>
    </div>
  </section>
);

export default FixedImageCTA;

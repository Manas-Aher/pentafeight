const IndustryCard = ({ title, description, iconPath, iconImgSrc, className = '' }) => {
  return (
    <div
      className={`move-thumb-inner min-h-[300px] w-full max-w-[360px] rounded-[16px] shadow-md sm:min-h-[320px] md:min-h-[350px] ${className}`}
      style={{
        background: 'linear-gradient(34deg, rgb(240, 108, 48) 0%, rgb(241, 159, 122) 100%)',
      }}
    >
      <div className="flex h-full min-h-[300px] flex-col justify-center gap-3 px-5 py-8 sm:min-h-[320px] md:min-h-[350px]">
        <div className="flex items-center gap-3">
          <div
            className="w-max rounded-full border border-[#f06c30] bg-black p-3"
            style={{ background: 'linear-gradient(344deg, rgba(255, 255, 255, 0) 0%, rgba(240, 108, 48, 0.796) 100%)' }}
          >
            {iconImgSrc ? (
              <img src={iconImgSrc} alt={title} className="h-10 w-auto sm:h-12" />
            ) : (
              <svg className="h-10 w-auto text-white sm:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {iconPath}
              </svg>
            )}
          </div>
          <h3 className="text-xl font-bold leading-tight text-white md:text-2xl" style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
            {title}
          </h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-white" style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default IndustryCard;

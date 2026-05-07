const Hero = () => {
  return (
    <div className="relative w-full h-[450px] flex items-center overflow-hidden bg-gradient-to-r from-[#FFF5F7] via-[#FFF5F7] to-transparent">
      {/* الـ Text Content */}
      <div className="relative z-10 pl-20 w-1/2">
        <h1 className="text-5xl font-bold text-gray-800 leading-tight mb-4">
          Premium Flowers <br /> 
          for Every Occasion
        </h1>
        <p className="text-gray-500 text-sm max-w-sm mb-8 leading-relaxed">
          Handpicked blooms delivered fresh to your doorstep. Make every moment special with Bloom.
        </p>
        <button className="bg-[#FFB7C5] text-gray-800 px-8 py-3 rounded-full font-medium hover:bg-[#ffa4b5] transition-all shadow-sm">
          Shop Now
        </button>
      </div>

      {/* الـ Image Container مع الـ Masking الفني */}
      <div className="absolute right-0 top-0 h-full w-[60%]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF5F7] to-transparent z-10 w-1/3"></div>
        <img 
          src="/images/par.jpg" 
          alt="Premium Flowers Background" 
          className="w-full h-full object-cover opacity-80"
        />
      </div>
    </div>
  );
};

export default Hero;
const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-300 h-[350px] flex items-center justify-center text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Biggest Sale of the Year 🔥
        </h1>
        <p className="mb-4">Up to 70% OFF on Electronics & Fashion</p>
        <button className="bg-yellow-400 text-black px-6 py-2 rounded-md font-semibold">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
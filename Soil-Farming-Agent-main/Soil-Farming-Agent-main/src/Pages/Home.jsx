import { Link } from "react-router-dom";
import Container from "../components/container";

const Home = () => {
  return (
    <>
      {/* hero section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Background with Overlay */}
        <div
          className="absolute bg-black/80 inset-0 bg-[url('https://i.pinimg.com/1200x/46/04/4a/46044aa6ddf0a2961621d7f714557e8c.jpg')] bg-no-repeat bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          aria-hidden="true"
        >
          {/* Dynamic Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        </div>

        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center">
          {/* Responsive Heading */}
          <h1
            className="
          text-white font-serif tracking-tight text-center text-4xl sm:text-6xl md:text-8xl lg:text-[120px] leading-[1.1] drop-shadow-2xl
        "
          >
            <span className="block opacity-90">Part of future</span>
            <span className="italic font-light">agriculture.</span>
          </h1>

          {/* Responsive CTA (Optional but recommended for Hero sections) */}
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/soil">
              <button className="px-8 py-4 cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-medium hover:bg-white hover:text-green-900 transition-all duration-300">
                Explore Soil
              </button>
            </Link>
            <Link to="/distributors">
              <button className="px-8 py-4 cursor-pointer bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-all duration-300">
                Distributors
              </button>
            </Link>
          </div>
        </div>

        {/* Decorative Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* center section */}
      <Container className="bg-black bg-[url('https://i.pinimg.com/1200x/74/d8/bc/74d8bc27803edeabff1511c4acee4689.jpg')] bg-no-repeat bg-cover bg-center w-full py-20 hover:rounded-[3rem] relative overflow-hidden transition-all duration-1000 hover:scale-84 flex flex-col items-center justify-center border border-white/10 group">
        {/* Animated Background Glow - Added color back in */}
        <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] group-hover:opacity-100 transition-opacity duration-1000" />

        {/* Text Content */}
        <div className="relative z-10 text-center px-6">
          <h2 className="text-green-500 font-mono text-xs uppercase tracking-[0.3em] mb-6 opacity-80">
            Precision Nutrients & Analytics
          </h2>

          <p className="text-white text-3xl md:text-6xl font-serif leading-tight max-w-4xl mx-auto">
            {"Cultivating the earth with".split(" ").map((word, i) => (
              <span
                key={i}
                className="inline-block mr-3 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {word}
              </span>
            ))}
            <span className="italic text-green-400 block mt-2">
              intelligence.
            </span>
          </p>

          {/* NEW: Supplemental Text */}
          <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Beyond the surface lies a world of data. We decode soil composition
            to ensure
            <span className="text-white font-medium"> zero waste </span>
            and <span className="text-white font-medium"> maximum yield </span>
            through regenerative digital farming.
          </p>

          {/* NEW: Mini Stats Row */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/5 pt-12">
            <div className="text-center">
              <p className="text-green-500 font-mono text-sm uppercase mb-1">
                Health Index
              </p>
              <p className="text-white text-2xl font-bold">98.4%</p>
            </div>
            <div className="text-center">
              <p className="text-green-500 font-mono text-sm uppercase mb-1">
                Resources
              </p>
              <p className="text-white text-2xl font-bold">-30% H₂O</p>
            </div>
            <div className="text-center hidden md:block">
              <p className="text-green-500 font-mono text-sm uppercase mb-1">
                Carbon Sequest
              </p>
              <p className="text-white text-2xl font-bold">12.4t</p>
            </div>
          </div>

          <div className="mt-12 flex justify-center gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-1 h-1 bg-green-500 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
        </div>

        {/* Subtle Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-10" />
      </Container>

      {/* 3rd section */}
      <section className="w-full py-16 md:py-32 bg-white  flex flex-col items-center overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-green-900/10 pb-12">
            {/* Left Side: Headline */}
            <div className="max-w-2xl">
              <span className="text-green-600 font-mono text-sm uppercase tracking-widest mb-4 block">
                The Future of Farming
              </span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#1a4d2e] leading-[0.9] tracking-tighter">
                Revolutionizing <br />
                <span className="italic">Agriculture.</span>
              </h2>
            </div>

            {/* Right Side: Description (replaces the button's visual weight) */}
            <div className="max-w-md">
              <p className="text-lg md:text-xl text-green-800/80 leading-relaxed font-light italic">
                "Be part of a community dedicated to sustainable farming and
                innovative soil solutions. Together, we cultivate the
                intelligence of the earth."
              </p>
            </div>
          </div>

          {/* Bottom Bar: Responsive Links/Stats instead of a button */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-12 gap-8 border-t border-green-900/10 pt-8">
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
              {/* First Insight */}
              <div className="group cursor-default">
                <p className="text-xs font-bold text-green-900/40 uppercase tracking-[0.2em] mb-1">
                  Foundation
                </p>
                <p className="text-green-900 font-medium leading-relaxed max-w-[200px]">
                  95% of our food comes from the{" "}
                  <span className="text-green-600">living skin</span> of the
                  Earth.
                </p>
              </div>

              {/* Second Insight */}
              <div className="group cursor-default">
                <p className="text-xs font-bold text-green-900/40 uppercase tracking-[0.2em] mb-1">
                  Regeneration
                </p>
                <p className="text-green-900 font-medium leading-relaxed max-w-[200px]">
                  Healthy soil captures carbon and{" "}
                  <span className="text-green-600">restores balance</span>.
                </p>
              </div>
            </div>

            {/* Visual Divider - Responsive hidden on mobile */}
            <div className="h-[1px] flex-1 bg-green-900/10 mx-8 hidden lg:block" />

            {/* Final Statement */}
            <div className="text-right">
              <p className="text-sm text-green-900/60 font-serif italic italic text-right">
                "The soil is the great connector of lives."
              </p>
              <p className="text-[10px] font-bold text-green-900/30 uppercase tracking-widest mt-1">
                Modern Ecology — 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4th section */}
      <Container className="bg-black bg-[url('https://i.pinimg.com/originals/80/6d/00/806d00c6572c7f04bd8fe6ec9967dd1b.gif')] bg-no-repeat bg-cover bg-center w-full py-20 hover:rounded-[3rem] relative overflow-hidden transition-all duration-1000 hover:scale-95 flex flex-col items-center justify-center border border-white/10 group">
        {/* Animated Background Glow */}
        <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] group-hover:opacity-100 transition-opacity duration-1000" />

        {/* Text Content */}
        <div className="relative z-10 text-center px-6">
          <h2 className="text-green-500 font-mono text-xs uppercase tracking-[0.3em] mb-6 opacity-80">
            Soil Health & Sustainable Farming
          </h2>

          <p className="text-3xl md:text-6xl font-serif leading-tight max-w-4xl mx-auto">
            {"Nurturing the soil for".split(" ").map((word, i) => (
              <span
                key={i}
                className="inline-block mr-3 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {word}
              </span>
            ))}
            <span className="italic text-green-400 block mt-2">
              sustainable harvests.
            </span>
          </p>

          {/* Updated Description */}
          <p className="mt-8 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Healthy soil is the foundation of successful farming. By
            understanding soil nutrients, moisture levels, and organic matter,
            farmers can grow stronger crops while protecting the land for future
            generations. Our platform helps optimize
            <span className="text-white font-medium"> soil fertility </span>
            and
            <span className="text-white font-medium"> crop productivity </span>
            through smart soil insights.
          </p>

          {/* Soil Farming Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/5 pt-12">
            <div className="text-center">
              <p className="text-green-500 font-mono text-sm uppercase mb-1">
                Soil Health
              </p>
              <p className="text-white text-2xl font-bold">95%</p>
            </div>

            <div className="text-center">
              <p className="text-green-500 font-mono text-sm uppercase mb-1">
                Water Saved
              </p>
              <p className="text-white text-2xl font-bold">-25%</p>
            </div>

            <div className="text-center hidden md:block">
              <p className="text-green-500 font-mono text-sm uppercase mb-1">
                Crop Yield
              </p>
              <p className="text-white text-2xl font-bold">+40%</p>
            </div>
          </div>

          <div className="mt-12 flex justify-center gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-1 h-1 bg-green-500 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
        </div>

        {/* Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-10" />
      </Container>

      {/* 5th section */}
      <Container>
        <section className="py-16">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-700">
              Improve Your Soil Health
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Healthy soil leads to better crop production. Follow these
              essential soil management practices to improve soil fertility and
              crop yield.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-2">
                Use Organic Fertilizers
              </h3>
              <p className="text-gray-600 text-sm">
                Organic fertilizers like compost and manure improve soil
                structure and increase nutrient availability.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-xl font-semibold mb-2">Proper Irrigation</h3>
              <p className="text-gray-600 text-sm">
                Maintaining the right moisture level helps plants absorb
                nutrients effectively from the soil.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🌾</div>
              <h3 className="text-xl font-semibold mb-2">Crop Rotation</h3>
              <p className="text-gray-600 text-sm">
                Rotating crops helps maintain soil fertility and reduces pest
                and disease problems.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🧪</div>
              <h3 className="text-xl font-semibold mb-2">Soil Testing</h3>
              <p className="text-gray-600 text-sm">
                Regular soil testing helps determine nutrient levels and
                improves fertilizer management.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🍃</div>
              <h3 className="text-xl font-semibold mb-2">Add Organic Matter</h3>
              <p className="text-gray-600 text-sm">
                Organic matter improves soil structure, water retention and
                microbial activity.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">
                Prevent Soil Erosion
              </h3>
              <p className="text-gray-600 text-sm">
                Use cover crops and mulching to protect soil from erosion and
                nutrient loss.
              </p>
            </div>
          </div>
        </section>
      </Container>

      {/* last section */}
      <Container className="bg-[#0a0c0a] w-full py-16 md:py-24 rounded-[2rem] relative overflow-hidden scale-84 transition-all duration-1000 flex flex-col items-center justify-center border border-white/5 group">
        {/* Background Image with a subtle darken overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.pinimg.com/1200x/74/d8/bc/74d8bc27803edeabff1511c4acee4689.jpg"
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-[3000ms]"
            alt="Soil Texture"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 w-full max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: The Narrative */}
            <div className="text-left">
              <h2 className="text-green-500 font-mono text-xs uppercase tracking-[0.4em] mb-4">
                Subterranean Intelligence
              </h2>
              <h1 className="text-white text-4xl md:text-6xl font-serif leading-none mb-6">
                The Earth's <br />
                <span className="italic text-green-400">Living Memory.</span>
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                A single teaspoon of healthy soil contains more microorganisms
                than there are people on Earth. We don't just farm; we manage a{" "}
                <span className="text-white font-medium">
                  complex biological network
                </span>{" "}
                that regulates our climate, filters our water, and breathes life
                into every seed.
              </p>
            </div>

            {/* Right Column: The "Soil Specs" */}
            <div className="bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 p-8 space-y-8">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-green-400 uppercase tracking-widest">
                  <span>Microbial Activity</span>
                  <span>Optimal</span>
                </div>
                <div className="h-[1px] w-full bg-white/10 relative">
                  <div className="absolute h-full bg-green-500 w-[85%] shadow-[0_0_10px_#22c55e]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-500 text-[10px] uppercase font-bold mb-1">
                    Organic Matter
                  </p>
                  <p className="text-white text-2xl font-light tracking-tighter">
                    8.2<span className="text-sm ml-1 text-green-500">%</span>
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase font-bold mb-1">
                    Carbon Storage
                  </p>
                  <p className="text-white text-2xl font-light tracking-tighter">
                    High<span className="text-sm ml-1 text-green-500">↑</span>
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-gray-400 leading-tight italic border-l border-green-500 pl-4">
                "Soil is the interface between biology and geology. It is the
                bridge where the dead return to life."
              </p>
            </div>
          </div>

          {/* Bottom Fact Row */}
          <div className="mt-16 flex flex-wrap justify-between gap-8 border-t border-white/5 pt-10 opacity-60">
            <div className="text-center md:text-left">
              <p className="text-white font-bold text-sm">Regeneration</p>
              <p className="text-xs text-gray-400">
                Restoring topsoil 10x faster than nature.
              </p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-white font-bold text-sm">Biodiversity</p>
              <p className="text-xs text-gray-400">
                Protecting 10,000+ species per acre.
              </p>
            </div>
            <div className="hidden md:block">
              <p className="text-white font-bold text-sm">Hydration</p>
              <p className="text-xs text-gray-400">
                Increased water retention by 25%.
              </p>
            </div>
          </div>
        </div>

        {/* Scanline & Grain Effect for that "Future UI" feel */}
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </Container>
    </>
  );
};

export default Home;

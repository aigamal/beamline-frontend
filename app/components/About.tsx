export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center lg:text-left mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading mb-4 lg:mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            MENA Satellite Experts Since 2015
          </h2>
          <div className="flex justify-center lg:justify-start">
            <div className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30">
              <p className="text-sm text-cyan-300 uppercase tracking-wider font-medium">
                Trusted by Leading Broadcasters
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 text-base lg:text-lg order-2 lg:order-1">
            <p className="leading-relaxed text-gray-300">
              Beamline specializes in end-to-end satellite solutions for TV broadcasters across 
              the Middle East and North Africa. Our team brings deep expertise in 
              <span className="text-cyan-400 font-semibold"> Nilesat, Arabsat</span>, 
              and regional regulatory compliance.
            </p>
            <p className="leading-relaxed text-gray-300">
              We combine cutting-edge technology with local market knowledge to deliver 
              turnkey solutions that get your channel on air faster and keep it running 
              smoothly with <span className="text-purple-400 font-semibold">24/7 technical support</span>.
            </p>
            <div className="pt-4">
              <button className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-blue-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25">
                <span className="relative z-10">Learn Our Story</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 lg:gap-6 order-1 lg:order-2">
            <div className="group p-4 lg:p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 text-center backdrop-blur-sm hover:transform hover:scale-105">
              <h3 className="text-xl lg:text-2xl font-bold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">8+ Years</h3>
              <p className="text-gray-300 text-sm lg:text-base">Regional Experience</p>
            </div>
            <div className="group p-4 lg:p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 text-center backdrop-blur-sm hover:transform hover:scale-105">
              <h3 className="text-xl lg:text-2xl font-bold text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">100+</h3>
              <p className="text-gray-300 text-sm lg:text-base">Channels Launched</p>
            </div>
            <div className="group p-4 lg:p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300 text-center backdrop-blur-sm hover:transform hover:scale-105">
              <h3 className="text-xl lg:text-2xl font-bold text-green-400 mb-2 group-hover:text-green-300 transition-colors">24/7</h3>
              <p className="text-gray-300 text-sm lg:text-base">Technical Support</p>
            </div>
            <div className="group p-4 lg:p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300 text-center backdrop-blur-sm hover:transform hover:scale-105">
              <h3 className="text-xl lg:text-2xl font-bold text-orange-400 mb-2 group-hover:text-orange-300 transition-colors">5 Days</h3>
              <p className="text-gray-300 text-sm lg:text-base">Average Launch Time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
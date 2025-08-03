import { FaHandshake, FaSatelliteDish, FaBroadcastTower } from 'react-icons/fa'

export default function Process() {
  const steps = [
    {
      icon: <FaHandshake className="w-10 h-10 lg:w-12 lg:h-12" />,
      title: "Consultation",
      desc: "Comprehensive needs analysis & technical planning tailored to your requirements",
      gradient: "from-cyan-500/20 to-blue-500/20",
      border: "border-cyan-500/30",
      iconColor: "text-cyan-400",
      number: "01"
    },
    {
      icon: <FaSatelliteDish className="w-10 h-10 lg:w-12 lg:h-12" />,
      title: "Service Setup",
      desc: "Infrastructure deployment & comprehensive testing procedures with quality assurance",
      gradient: "from-purple-500/20 to-pink-500/20",
      border: "border-purple-500/30",
      iconColor: "text-purple-400",
      number: "02"
    },
    {
      icon: <FaBroadcastTower className="w-10 h-10 lg:w-12 lg:h-12" />,
      title: "Broadcast Live",
      desc: "Channel launch & ongoing 24/7 technical support with monitoring",
      gradient: "from-emerald-500/20 to-green-500/20",
      border: "border-emerald-500/30",
      iconColor: "text-emerald-400",
      number: "03"
    }
  ]

  return (
    <section id="process" className="relative py-16 sm:py-20 lg:py-24 px-4 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm text-emerald-400 uppercase tracking-wider font-medium bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
              Our Process
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading mb-4">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              From Zero to Broadcast
            </span>
            <br />
            <span className="text-white">in 5 Days</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Our streamlined process gets your channel on-air quickly and efficiently with minimal hassle
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connection lines for desktop */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-cyan-500/50 via-purple-500/50 to-emerald-500/50"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Step number */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-gray-800 to-gray-700 rounded-full border-2 border-gray-600 flex items-center justify-center z-10">
                <span className="text-sm font-bold text-gray-300">{step.number}</span>
              </div>
              
              <div className={`relative p-6 lg:p-8 bg-gradient-to-br ${step.gradient} rounded-2xl border ${step.border} hover:border-opacity-60 transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-sm text-center group-hover:shadow-xl`}>
                {/* Icon */}
                <div className={`${step.iconColor} mb-6 group-hover:scale-110 transition-transform duration-300 flex justify-center`}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl lg:text-2xl font-semibold mb-4 text-white group-hover:text-gray-100 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                  {step.desc}
                </p>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 lg:mt-16">
          <button className="group bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-500 hover:from-purple-500 hover:via-emerald-500 hover:to-cyan-500 text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 bg-[length:200%_200%] animate-gradient">
            <span className="flex items-center space-x-2">
              <span>Start Your Launch</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5M6 12h12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
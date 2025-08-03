import { FaCloud, FaCog, FaShieldAlt, FaChartLine, FaCertificate, FaTv } from 'react-icons/fa';

export default function Services() {
  const services = [
    {
      icon: <FaCloud className="w-8 h-8" />,
      title: "Cloud Playout & Scheduling",
      desc: "Fully managed broadcast automation with redundancy and 99.9% uptime guarantee",
      gradient: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-500/30",
      iconColor: "text-blue-400"
    },
    {
      icon: <FaCog className="w-8 h-8" />,
      title: "Encoding & Multiplexing", 
      desc: "Advanced compression and signal optimization for maximum efficiency",
      gradient: "from-purple-500 to-violet-500",
      borderColor: "border-purple-500/30",
      iconColor: "text-purple-400"
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: "Secure Uplink",
      desc: "Military-grade encryption for satellite feeds with AES-256 protection",
      gradient: "from-green-500 to-emerald-500",
      borderColor: "border-green-500/30",
      iconColor: "text-green-400"
    },
    {
      icon: <FaChartLine className="w-8 h-8" />,
      title: "QC & Compliance",
      desc: "24/7 monitoring and regulatory adherence across all MENA territories",
      gradient: "from-yellow-500 to-orange-500",
      borderColor: "border-yellow-500/30",
      iconColor: "text-yellow-400"
    },
    {
      icon: <FaCertificate className="w-8 h-8" />,
      title: "Licensing Help",
      desc: "End-to-end MENA spectrum authorization and regulatory support",
      gradient: "from-pink-500 to-rose-500",
      borderColor: "border-pink-500/30",
      iconColor: "text-pink-400"
    },
    {
      icon: <FaTv className="w-8 h-8" />,
      title: "Channel Analytics",
      desc: "Real-time audience metrics and EPG management with detailed insights",
      gradient: "from-indigo-500 to-blue-500",
      borderColor: "border-indigo-500/30",
      iconColor: "text-indigo-400"
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 px-4 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading mb-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            More Than Bandwidth
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive value-added services to streamline your broadcast operations
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`group relative p-6 lg:p-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border ${service.borderColor} hover:border-opacity-60 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl backdrop-blur-sm overflow-hidden`}
            >
              {/* Glowing background effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-xl`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className={`${service.iconColor} mb-4 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-lg lg:text-xl font-semibold mb-3 text-white group-hover:text-cyan-300 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Hover gradient border effect */}
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 lg:mt-16">
          <button className="group relative bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-pink-500 hover:via-purple-500 hover:to-cyan-500 text-white font-semibold px-10 py-4 rounded-full transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
            <span className="relative z-10">View All Services</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
          </button>
        </div>
      </div>
    </section>
  )
}
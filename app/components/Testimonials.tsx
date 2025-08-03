import { FaStar } from 'react-icons/fa';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Launched on Nilesat in just 5 days - Beamline's expertise saved us months of setup time.",
      author: "Ahmed Al-Farsi",
      company: "Al Arabiya News",
      rating: 5
    },
    {
      quote: "Reduced our broadcast OPEX by 40% while improving reliability. A true partner for MENA channels.",
      author: "Layla Nassar",
      company: "MBC Network",
      rating: 5
    },
    {
      quote: "Their 24/7 support team resolved a critical uplink issue in under an hour. Outstanding service.",
      author: "Omar Khoury",
      company: "Rotana TV",
      rating: 5
    }
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading mb-4 text-secondary">
            Trusted by Regional Broadcasters
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Join hundreds of successful TV channels across the MENA region
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group p-6 lg:p-8 bg-dark rounded-xl border border-primary/20 hover:border-secondary/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-secondary/10">
              {/* Star Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6 leading-relaxed text-base lg:text-lg">
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="border-t border-primary/20 pt-4">
                <h4 className="font-semibold text-accent group-hover:text-white transition-colors duration-300">
                  {testimonial.author}
                </h4>
                <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                  {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 lg:mt-16">
          <p className="text-gray-400 mb-4">
            Ready to join our satisfied customers?
          </p>
          <button className="bg-secondary hover:bg-secondary/90 text-dark font-semibold px-8 py-3 rounded-full transition-all transform hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  )
}
import React, { useState, useEffect } from 'react';
import {
  Search,
  Share2,
  MousePointer,
  FileText,
  Mail,
  Palette,
  TrendingUp,
  Users,
  Target,
  PenTool,
  Send,
  Globe
} from 'lucide-react';
import Quickenquiry from './Quickenquiry';



const ServicePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      id: 1,
      title: "SEO Services",
      description: "Boost your online visibility with comprehensive SEO strategies",
      features: ["On-page SEO", "Off-page SEO", "Technical SEO"],
      icon: <Search className="w-8 h-8" />,
      gradient: "from-blue-500 to-purple-600",
      bgGradient: "from-blue-50 to-purple-50"
    },
    {
      id: 2,
      title: "Social Media Marketing",
      description: "Engage your audience across all major social platforms",
      features: ["Facebook Marketing", "Instagram Marketing", "LinkedIn Marketing"],
      icon: <Share2 className="w-8 h-8" />,
      gradient: "from-pink-500 to-rose-600",
      bgGradient: "from-pink-50 to-rose-50"
    },
    {
      id: 3,
      title: "PPC Advertising",
      description: "Drive targeted traffic with strategic paid advertising campaigns",
      features: ["Google Ads", "Meta Ads", "Campaign Optimization"],
      icon: <MousePointer className="w-8 h-8" />,
      gradient: "from-green-500 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-50"
    },
    {
      id: 4,
      title: "Content Marketing",
      description: "Create compelling content that converts and engages",
      features: ["Blog Writing", "Infographics", "Content Strategy"],
      icon: <FileText className="w-8 h-8" />,
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50"
    },
    {
      id: 5,
      title: "Email Marketing",
      description: "Build lasting relationships through strategic email campaigns",
      features: ["Campaign Design", "Automation", "Analytics & Reporting"],
      icon: <Mail className="w-8 h-8" />,
      gradient: "from-indigo-500 to-blue-600",
      bgGradient: "from-indigo-50 to-blue-50"
    },
    {
      id: 6,
      title: "Website Design & Branding",
      description: "Create stunning digital experiences that reflect your brand",
      features: ["Web Design", "Brand Identity", "UI/UX Design"],
      icon: <Palette className="w-8 h-8" />,
      gradient: "from-violet-500 to-purple-600",
      bgGradient: "from-violet-50 to-purple-50"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative min-h-150 min-w-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background with Images */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 transition-all duration-1000 ease-out">
          <div className="absolute inset-0 bg-black opacity-50 transition-opacity duration-1000"></div>

          {/* Background Images */}
          <div className="absolute inset-0 opacity-20 transition-opacity duration-1500">
            <div
              className="absolute top-0 left-0 w-full h-full bg-cover bg-center transform transition-transform duration-[3000ms] ease-out hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80')`,
                backgroundBlendMode: 'overlay'
              }}
            ></div>
          </div>

          {/* Additional Marketing-themed Images */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute top-10 right-10 w-96 h-96 bg-cover bg-center rounded-full transform rotate-12 transition-all duration-[4000ms] ease-out hover:rotate-45 hover:scale-110"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
                filter: 'blur(2px)'
              }}
            ></div>
            <div
              className="absolute bottom-10 left-10 w-80 h-80 bg-cover bg-center rounded-full transform -rotate-12 transition-all duration-[4000ms] ease-out hover:-rotate-45 hover:scale-110"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1553028826-f4804a6dba3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
                filter: 'blur(2px)'
              }}
            ></div>
          </div>

          {/* Animated Gradient Overlays */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse transition-all duration-[2000ms] hover:opacity-30"></div>
            <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse transition-all duration-[2000ms] hover:opacity-30"></div>
            <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse transition-all duration-[2000ms] hover:opacity-30"></div>
          </div>

          {/* Floating Marketing Elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-1/4 left-1/6 w-32 h-32 bg-white rounded-lg transform rotate-45 animate-pulse transition-all duration-[3000ms] hover:rotate-90 hover:scale-125"></div>
            <div className="absolute top-1/3 right-1/6 w-24 h-24 bg-white rounded-full animate-bounce transition-all duration-[3000ms] hover:scale-125"></div>
            <div className="absolute bottom-1/4 left-1/4 w-28 h-28 bg-white rounded-lg transform -rotate-12 animate-pulse transition-all duration-[3000ms] hover:-rotate-45 hover:scale-125"></div>
            <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-white rounded-full animate-bounce transition-all duration-[3000ms] hover:scale-125"></div>
          </div>
        </div>

        {/* Content */}
        <div className={`relative z-10 text-center text-white px-10 max-w-5xl mx-auto mb-20 transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className={`text-6xl md:text-8xl font-bold font-serif mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse transform transition-all duration-1500 ease-out ${isVisible ? 'scale-100' : 'scale-90'}`}>
            Saumata
          </h1>
          <p className={`text-xl md:text-2xl mb-4 font-semibold transform transition-all duration-1000 delay-300 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
            Digital Marketing Agency
          </p>
          <p className={`text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90 font-semibold transform transition-all duration-1000 delay-500 ease-out ${isVisible ? 'translate-y-0 opacity-90' : 'translate-y-5 opacity-0'}`}>
            Transforming businesses through innovative digital strategies and cutting-edge marketing solutions
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center transform transition-all duration-1000 delay-700 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-500 transform hover:scale-110 hover:shadow-2xl shadow-lg hover:shadow-purple-500/50">
              Explore Our Services
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-white-900 font-bold py-4 px-8 rounded-full transition-all duration-500 transform hover:scale-110 hover:shadow-2xl">
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <div className={`text-center mb-16 transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent transition-all duration-700 hover:from-blue-600 hover:to-purple-600">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto transition-colors duration-500 hover:text-gray-800">
            Comprehensive digital marketing solutions tailored to accelerate your business growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`relative group bg-gradient-to-br ${service.bgGradient} rounded-2xl p-8 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 hover:rotate-1 overflow-hidden cursor-pointer ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5 transition-opacity duration-500 group-hover:opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-900 to-transparent rounded-full transform translate-x-8 -translate-y-8 transition-transform duration-700 group-hover:translate-x-6 group-hover:-translate-y-6 group-hover:scale-110"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-gray-900 to-transparent rounded-full transform -translate-x-4 translate-y-4 transition-transform duration-700 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:scale-110"></div>
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} text-white mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 transition-all duration-300 group-hover:text-gray-800 group-hover:scale-105">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed transition-all duration-300 group-hover:text-gray-700">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={`flex items-center text-gray-700 transition-all duration-300 group-hover:text-gray-800 transform ${hoveredService === service.id ? 'translate-x-2' : ''}`}
                      style={{
                        transitionDelay: `${featureIndex * 50}ms`
                      }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient} mr-3 transition-all duration-300 group-hover:scale-150`}></div>
                      <span className="transition-all duration-300 group-hover:font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`w-full bg-gradient-to-r ${service.gradient} text-white font-semibold py-3 px-6 rounded-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0`}>
                  <span className="transition-all duration-300 group-hover:tracking-wider">
                    Learn More
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-20 px-4 transition-all duration-1000 hover:from-gray-800 hover:to-gray-700">
        <div className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 transition-all duration-500 hover:scale-105 hover:text-blue-300">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto transition-all duration-500 hover:text-gray-200">
            Let's discuss how our digital marketing expertise can help you achieve your business goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-500 transform hover:scale-110 hover:shadow-2xl shadow-lg hover:shadow-purple-500/50 active:scale-95">
              <span className="transition-all duration-300 hover:tracking-wider">
                Start Your Project
              </span>
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-white-900 font-bold py-4 px-8 rounded-full transition-all duration-500 transform hover:scale-110 hover:shadow-2xl active:scale-95">
              <span className="transition-all duration-300 hover:tracking-wider">
                Schedule a Call
              </span>
            </button>
          </div>
        </div>
      </div>
<Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default ServicePage;
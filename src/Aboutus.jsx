import React, { useState, useEffect } from 'react';
import {
  Target, Award, TrendingUp, Calendar, CheckCircle,
  Star, Globe, Zap, Heart, Shield, Rocket, BarChart3,
  PieChart, Smartphone, ChevronLeft, ChevronRight,
  Lightbulb, ShieldCheck, Clock, Users, Circle, ArrowRight,
  Download // Added Download icon for the PDF button
} from 'lucide-react';
import About_Pic from './assets/Aboutpic.jpg';
import Quickenquiry from './Quickenquiry';
import { Helmet } from 'react-helmet-async';
import Pdf from './assets/Klyrosys brochure updated(8).pdf'
const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);


  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const milestones = [
    {
      year: "2019",
      title: "Agency Founded",
      description: "Started with a vision to transform digital marketing landscape",
      icon: <Rocket className="w-5 h-5" />
    },
    {
      year: "2020",
      title: "First Major Campaign",
      description: "Launched successful campaign resulting in 300% ROI for client",
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      year: "2021",
      title: "Team Expansion",
      description: "Grew to 15+ specialists across multiple disciplines",
      icon: <Users className="w-5 h-5" />
    },
    {
      year: "2022",
      title: "Industry Recognition",
      description: "Won 'Best Digital Marketing Agency' award",
      icon: <Award className="w-5 h-5" />
    },
    {
      year: "2023",
      title: "Global Reach",
      description: "Expanded services to international markets",
      icon: <Globe className="w-5 h-5" />
    },
    {
      year: "2024",
      title: "Innovation Hub",
      description: "Launched AI-powered marketing solutions",
      icon: <Zap className="w-5 h-5" />
    }
  ];

  const certifications = [
    {
      name: "Google Partner",
      icon: <img src="https://www.transparentpng.com/download/google-logo/colorful-google-logo-transparent-clipart-download-u3DWLj.png" alt="Google Partner" className="w-12 h-12 object-contain" />,
      description: "Certified Google Ads and Analytics expertise"
    },
    {
      name: "Facebook Blueprint",
      icon: <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/1024px-Facebook_f_logo_%282019%29.svg.png" alt="Facebook Blueprint" className="w-12 h-12 object-contain" />,
      description: "Advanced social media advertising certification"
    },

    {
      name: "AWS Partner",
      icon: <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/1024px-Amazon_Web_Services_Logo.svg.png" alt="AWS Partner" className="w-12 h-12 object-contain" />,
      description: "Cloud infrastructure and hosting solutions"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed", icon: Target, color: "from-purple-500 to-pink-500" },
    { number: "200+", label: "Happy Clients", icon: Star, color: "from-blue-500 to-cyan-500" },
    { number: "98%", label: "Success Rate", icon: Award, color: "from-green-500 to-emerald-500" },
    { number: "24/7", label: "Support", icon: Shield, color: "from-orange-500 to-red-500" }
  ];

  const features = [
    { icon: Globe, title: "Global", subtitle: "Reach", description: "Worldwide presence" },
    { icon: Zap, title: "Fast", subtitle: "Results", description: "Quick turnaround" },
    { icon: Heart, title: "Passionate", subtitle: "Team", description: "Dedicated experts" },
    { icon: TrendingUp, title: "Growth", subtitle: "Focused", description: "ROI driven" }
  ];



  // Function to handle PDF download
  const downloadBrochure = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = Pdf; // Path to your PDF file
    link.download = 'Klyrosys brochure updated(8).pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Klyrosys",
  "url": "https://www.klyrosys.com/",
  "logo": "https://www.klyrosys.com/assets/klyrosyslatest_imagelogo-B6Mw3bfN.png",
  "description": "Klyrosys delivers expert digital marketing, SEO, PPC, social media, and IT services. Helping businesses grow with creative, data-driven strategies since 2015.",
  "telephone": "+91 9310068053",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Unit No-1107, TOWER-C, Noida One, Rasoolpur Nawada, Industrial Area, Sector 62",
    "addressLocality": "Noida",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "201309",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 28.5706333,
    "longitude": 77.3272147
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "10:00",
      "closes": "18:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/klyrosys_digital_it_solution/",
    "https://www.facebook.com/klyrosysdigitalitsolution/",
    "https://www.linkedin.com/company/klyrosys-digital-it-solution/",
    "https://youtube.com/@klyrosys",
    "https://www.klyrosys.com/"
  ]
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white overflow-x-hidden ">
      <Helmet>
        <title>About Klyrosys | Leading Digital Marketing & IT Company</title>
        <meta name="description" content="Discover Klyrosys, a trusted digital marketing and IT services company since 2015. Delivering SEO, PPC, social media, and web solutions to 200+ businesses." />
        <meta name="keywords" content="About Klyrosys, Digital marketing company India, IT services company India, SEO & digital marketing agency, Best digital marketing company, Trusted digital marketing services, About our IT solutions company, Leading digital marketing and IT services provider since 2015, Why choose Klyrosys digital marketing company, Top digital marketing agency with IT solutions in India" />
      <link rel="canonical" href="https://www.klyrosys.com/aboutus" />
       <script type="application/ld+json">
                {JSON.stringify(ABOUT_PAGE_SCHEMA)}
              </script>
      </Helmet>
      {/* Hero Section */}
      <div className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${About_Pic})` }}
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
            <div className="text-center mb-8">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Klyrosys</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto font-bold">
                We are a digital marketing agency dedicated to driving growth and innovation for businesses worldwide.
              </p>
            </div>

            <div className="flex justify-center mt-10">
              <button
                onClick={downloadBrochure}
                className="cursor-pointer bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                Discover Our Story
                <Download className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Company Overview */}
      <section className="py-8 sm:py-16 md:py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading Section */}
          <div className="text-center mb-10 sm:mb-14 ">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Who We Are
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Klyrosys is a full-service digital agency combining technical expertise with creative marketing strategies to deliver comprehensive solutions that drive business growth.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left Content Column */}
            <div className="space-y-6 sm:space-y-8">
              {/* Text Blocks */}
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm text-center">
                  <p className="text-sm sm:text-base text-gray-700 mx-auto max-w-prose">
                    Founded in 2019, <span className="font-semibold text-blue-600">Klyrosys Digital Marketing Agency</span> has established itself as a leader in digital transformation. We've helped businesses of all sizes navigate the complex digital landscape with confidence.
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`group relative overflow-hidden rounded-lg sm:rounded-xl bg-white p-3 sm:p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center`}
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className={`bg-gradient-to-r ${stat.color} rounded-lg p-2 sm:p-3 mb-2`}>
                        <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div>
                        <div className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                          {stat.number}
                        </div>
                        <div className="text-gray-600 text-xs sm:text-sm">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white shadow-lg">
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                    >
                      <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3 text-white" />
                      <div className="text-lg sm:text-xl font-bold mb-1 text-center">{feature.title}</div>
                      <div className="text-xs sm:text-sm opacity-90 text-center">{feature.subtitle}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Core Philosophy
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              The guiding principles that shape our approach and define our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* Mission Card */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 sm:p-8">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="bg-white/20 p-2 sm:p-3 rounded-full mr-3 sm:mr-4">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center">Our Mission</h3>
                </div>
                <p className="text-white/90 leading-relaxed text-sm sm:text-base text-center">
                  To empower businesses with innovative, data-driven digital solutions that drive sustainable growth. We're committed to enhancing brand visibility and delivering measurable ROI.
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col items-center space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                  <div className="bg-blue-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Strategic Growth</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We develop customized digital strategies that accelerate business expansion.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4 sm:space-y-6">
                  <div className="bg-purple-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Brand Excellence</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We enhance your brand's digital footprint across all platforms.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 sm:p-8">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="bg-white/20 p-2 sm:p-3 rounded-full mr-3 sm:mr-4">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center">
                    Our Vision
                  </h3>
                </div>
                <p className="text-white/90 leading-relaxed text-sm sm:text-base text-center">
                  To redefine the digital marketing landscape by becoming the most trusted and innovative agency globally. We envision a future where businesses leverage cutting-edge digital strategies.
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col items-center space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                  <div className="bg-purple-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Global Innovation</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We pioneer digital marketing solutions that set new industry standards.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4 sm:space-y-6">
                  <div className="bg-blue-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Sustainable Impact</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We create digital strategies that deliver lasting value.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}


      {/* Certifications & CTA */}
      <section className="py-12 sm:py-16 md:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Industry Recognition
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Our certifications and partnerships validate our expertise and ensure we meet the highest professional standards.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3   gap-4 sm:gap-6 mb-10 sm:mb-14 ">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 p-4 sm:p-6 text-center flex flex-col items-center"
              >
                <div className="mb-3 sm:mb-4 flex justify-center">
                  {cert.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{cert.name}</h4>
                <p className="text-gray-600 text-xs sm:text-sm">{cert.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center text-white shadow-lg">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Ready to Elevate Your Digital Strategy?</h3>
            <p className="text-base sm:text-lg mb-5 sm:mb-6 opacity-90 max-w-2xl mx-auto">
              Partner with Klyrosys to develop a comprehensive digital marketing approach that delivers tangible results.
            </p>
            <button onClick={() => setIsPopupOpen(true)} className="group relative inline-flex items-center justify-center bg-white text-blue-600 font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg overflow-hidden">
              <span className="cursor-pointer relative z-10">Get Started Today</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </section>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default AboutUs;
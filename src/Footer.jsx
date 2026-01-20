import React from 'react';
import { 
  ArrowRight, Mail, Phone, MapPin, 
  Github, Twitter, Linkedin, Youtube, 
  Shield, Zap, BarChart3, Megaphone, Code 
} from 'lucide-react';
import logo from "./assets/klyrosyslatest_imagelogo.png";
import { Link } from 'react-router-dom';

const Footer = () => {
  // ✅ Moved services array here
  const services = [
    { name: "Search Media Marketing", path: "/SocialMediaMarketing" },
    { name: "SEO & Local SEO", path: "/seo" },
    { name: "Google & Meta Ads", path: "/ads" },
    { name: "E-mail Marketing & Lead Nurturing", path: "/email-marketing" },
    { name: "Branding & Graphic Design", path: "/branding" },
  ];

  return (
    <footer className="bg-gradient-to-r from-blue-300 via-white to-white text-gray-800 shadow-lg border-b border-blue-200 py-10">
     

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="space-y-6 text-center md:text-left">
            <div className="group">
              <div className="mb-6">
                <div className="flex justify-center md:justify-start mb-4">
                  <img 
                    src={logo} 
                    alt="Klyrosys Logo" 
                    className="h-15 sm:h-20 md:h-15 w-auto object-contain transition-all duration-300 hover:opacity-90"
                  />
                </div>
                <p className="text-gray-600 leading-relaxed text-mediun sm:text-base">
                  Transforming businesses with cutting-edge IT solutions and result-driven digital marketing strategies. We bridge technology and marketing for your success.
                </p>
              </div>
              
              {/* Specialties */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold text-gray-900 flex items-center justify-center md:justify-start">
                  <Megaphone className="w-4 h-4 mr-2 text-blue-500" />
                  Our Expertise
                </h5>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {['Web Dev', 'SEO', 'Google Ads', 'Social Media', 'App Dev', 'Local SEO', 'Email', 'Cloud'].map((specialty, index) => (
                    <span 
                      key={index} 
                      className="px-2.5 py-1 bg-gray-50 text-xs text-gray-700 rounded-full border border-gray-200 hover:bg-gray-100 hover:border-gray-300 transition-all duration-200"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* IT Services */}
          <div className="space-y-6 text-center md:text-left">
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-gray-900 flex items-center justify-center md:justify-start">
                <Code className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-500" />
                IT Solutions
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {[
                {name:'Custom Website Development', path:"/Customwebsite"},
                  {name:'Mobile App Development', path:"/Mobileappdevelopment"},
                 {name:'Cloud Services & Maintenance', path:"/Cloudservicesmaintenance"},
                  {name:'E-commerce Solutions', path:"/Ecommercesolution"},
                  {name:'ERP/CRM Solutions', path:"/Erpcrmsolution"},
                  
                ].map((service, index) => (
                 <li key={index} className="flex justify-center md:justify-start">
                    <Link
                      to={service.path}
                      className="text-gray-600 hover:text-indigo-600 transition duration-200 flex items-center group text-sm sm:text-[0.9375rem]"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 sm:mr-3 text-indigo-500 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-300" />
                      <span className="group-hover:font-medium">{service.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Digital Marketing Services */}
          <div className="space-y-6 text-center md:text-left">
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-gray-900 flex items-center justify-center md:justify-start">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-indigo-500" />
                Digital Marketing
              </h4>

              <ul className="space-y-2 sm:space-y-3">
                {[
                  {name:'Social Media Marketing', path:"/SocialMediaMarketing"}, 
                  {name:'SEO & Local SEO', path:"/SEO"},
                  {name:'Google & Meta Ads', path:"/GoogleMetaAds"},
                  {name:'Email Marketing', path:"/Emailmarketing"},
                  {name:'Branding & Graphic Design', path:"/Brandingandgraphic"},
                ]
                .map((service, index) => (
                  <li key={index} className="flex justify-center md:justify-start">
                    <Link
                      to={service.path}
                      className="text-gray-600 hover:text-indigo-600 transition duration-200 flex items-center group text-sm sm:text-[0.9375rem]"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 sm:mr-3 text-indigo-500 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-300" />
                      <span className="group-hover:font-medium">{service.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 text-center md:text-left">
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-gray-900 flex items-center justify-center md:justify-start">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-500" />
                Connect With Us
              </h4>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex flex-col items-center md:flex-row md:items-center text-gray-600 group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-50 rounded-lg flex items-center justify-center mr-0 md:mr-3 mb-2 md:mb-0 group-hover:bg-gray-100 transition-all duration-200 shadow-sm border border-gray-200 group-hover:border-gray-300">
                    <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 group-hover:text-blue-600" />
                  </div>
                  <div>
                    <a href="mailto:info@klyrosys.com" className="hover:text-blue-600 transition duration-200 text-sm sm:text-[0.9375rem]">
                      info@klyrosys.com
                    </a>
                  </div>
                </li>
                <li className="flex flex-col items-center md:flex-row md:items-center text-gray-600 group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-50 rounded-lg flex items-center justify-center mr-0 md:mr-3 mb-2 md:mb-0 group-hover:bg-gray-100 transition-all duration-200 shadow-sm border border-gray-200 group-hover:border-gray-300">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-500 group-hover:text-indigo-600" />
                  </div>
                  <div>
                    <a href="tel:+919310068053" className="hover:text-indigo-600 transition duration-200 text-sm sm:text-[0.9375rem]">
                     +91-9310068053
                    </a>
                  </div>
                </li>
                <li className="flex flex-col items-center md:flex-row md:items-start text-gray-600 group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-50 rounded-lg flex items-center justify-center mr-0 md:mr-3 mb-2 md:mb-0 mt-1 group-hover:bg-gray-100 transition-all duration-200 shadow-sm border border-gray-200 group-hover:border-gray-300">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 group-hover:text-blue-600" />
                  </div>
                  <div className="text-center md:text-left">
                    <span className="text-sm sm:text-[0.9375rem] leading-relaxed">
                 Unit No-1107, TOWER-C, Noida One, Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309
                    </span>
                  </div>
                </li>
              </ul>
              
              {/* Social Links */}
          
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center text-gray-500 text-xs sm:text-sm order-2 md:order-1">
              <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-500 rounded-full mr-2 sm:mr-3 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              </div>
              <span>© 2024 Klyrosys Digital. All rights reserved.</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm order-1 md:order-2">
              <Link to ='/Privacypolicy' className="text-gray-500 hover:text-gray-700 transition duration-200">Privacy Policy</Link>
              <Link to ='/Termsandcondition' className="text-gray-500 hover:text-gray-700 transition duration-200">Terms & Condition</Link>
              
              
            </div>
          </div>
        </div>
      </div>
    
    </footer>
  );
};

export default Footer;

import React, { useState } from 'react';
import { ExternalLink, Filter, ChevronDown, X, ArrowRight, Users, Target, BarChart3, Lightbulb, Award, Clock } from 'lucide-react';
import Port_image from "./assets/Potfolio_image.png"
import Pdf from "./assets/Case study latest.pdf"
import Quickenquiry from './Quickenquiry';
import { Helmet } from 'react-helmet-async';
import namanpic from './assets/Naman_pic.jpg'
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Portfolio categories
  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'seo', name: 'SEO' },
    { id: 'social', name: 'Social Media' },
    { id: 'ppc', name: 'PPC Campaigns' },
    { id: 'content', name: 'Content Marketing' },
    { id: 'web', name: 'Web Design' },
  ];

// Function to handle PDF download
  const downloadBrochure = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = Pdf; // Path to your PDF file
    link.download = 'Case study latest.pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  // Sample portfolio items
  const portfolioItems = [
    {
      id: 1,
      title: 'E-commerce SEO Transformation',
      category: 'seo',
      description: 'Increased organic traffic by 217% for an online retail store through comprehensive SEO strategy.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['217% Traffic Increase', '45% Higher Conversion', '300+ Keywords Ranked'],
      client: 'FashionForward Retail',
      duration: '6 Months',
      challenge: 'Low organic visibility and high bounce rate'
    },
    {
      id: 2,
      title: 'Social Media Campaign for Fitness Brand',
      category: 'social',
      description: 'Grew social media following by 85K in 3 months and increased engagement rate by 185%.',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['85K New Followers', '185% Engagement Increase', '1.2M Reach'],
      client: 'ActiveLife Fitness',
      duration: '3 Months',
      challenge: 'Low brand awareness and social media presence'
    },
    {
      id: 3,
      title: 'PPC Campaign for SaaS Company',
      category: 'ppc',
      description: 'Reduced cost per acquisition by 43% while increasing qualified leads by 68% quarter-over-quarter.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['43% Lower CPA', '68% More Leads', '22% ROAS'],
      client: 'CloudSolutions SaaS',
      duration: '4 Months',
      challenge: 'High customer acquisition costs with low ROI'
    },
    {
      id: 4,
      title: 'Content Strategy for FinTech Startup',
      category: 'content',
      description: 'Developed content strategy that generated over 15,000 monthly visitors and 1,200 newsletter signups.',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['15K Monthly Visitors', '1.2K Newsletter Signups', '45% Conversion Rate'],
      client: 'FinTech Innovations',
      duration: '5 Months',
      challenge: 'Lack of authority content and low organic traffic'
    },
    {
      id: 5,
      title: 'Website Redesign for Law Firm',
      category: 'web',
      description: 'Modern website redesign that increased user engagement by 78% and reduced bounce rate by 42%.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['78% More Engagement', '42% Lower Bounce Rate', '3.2x Page Views'],
      client: 'Justice Law Partners',
      duration: '3 Months',
      challenge: 'Outdated website with poor user experience'
    },
    {
      id: 6,
      title: 'Local SEO for Restaurant Chain',
      category: 'seo',
      description: 'Improved local search visibility resulting in 23% increase in foot traffic and 154% more calls.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['23% More Foot Traffic', '154% More Calls', 'Top 3 Local Rankings'],
      client: 'Urban Bites Restaurants',
      duration: '4 Months',
      challenge: 'Poor local search presence and visibility'
    },
  ];

  // Team members
  const teamMembers = [
    {
      name: 'Oliver Twist',
      role: 'CEO & Founder',
      bio: 'Digital marketing expert with over 12 years of experience in growth strategies.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Naman Agrawal',
      role: 'SEO Director',
      bio: 'Technical SEO specialist with a background in data analysis and algorithm updates.',
      image: namanpic,
    },
    {
      name: 'Maha',
      role: 'Creative Director',
      bio: 'Award-winning designer with expertise in brand storytelling and visual communication.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Kamlesh Maurya',
      role: 'PPC Specialist',
      bio: 'Certified Google Ads expert who has managed campaigns with multi-million dollar budgets.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];
  
  const filteredItems = activeFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

   const Klyrosys_PORTFOLIO_SCHEMA = {
    "@context": "http://schema.org",
    "@type": "Organization",
    "name": "Portfolio | Web Design, Mobile Apps & Marketing – Klyrosys",
    "image": "https://www.klyrosys.com/assets/klyrosyslatest_imagelogo-B6Mw3bfN.png",
    "url": "https://www.klyrosys.com/Portfolio",
    "description": "Klyrosys’ portfolio highlights web design, mobile apps, SEO, branding, and marketing projects—showcasing strategies that drive real business growth.",
    "telephone": "+919310068053",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Unit No-1107, TOWER-C, Noida One, Rasoolpur Nawada, Industrial Area, Sector 62",
      "addressLocality": "Noida",
      "postalCode": "201309",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5706333,
      "longitude": 77.3272147
    },
    "openingHours": "Mo-Su 10:00-18:00",
    "sameAs": [
      "https://www.instagram.com/klyrosys_digital_it_solution/",
      "https://www.facebook.com/klyrosysdigitalitsolution/",
      "https://www.linkedin.com/company/klyrosys-digital-it-solution/",
      "https://youtube.com/@klyrosys",
      "https://www.klyrosys.com/"
    ]
  };

  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title>Portfolio | Web Design, Mobile Apps & Marketing – Klyrosys</title>
                <meta name="description" content="Klyrosys’ portfolio highlights web design, mobile apps, SEO, branding, and marketing projects—showcasing strategies that drive real business growth." />
                <meta name="keywords" content="Klyrosys portfolio, digital marketing portfolio, web design portfolio, mobile app portfolio, SEO project portfolio, branding and graphic design portfolio, IT solutions portfolio, successful client projects Klyrosys, case studies and portfolio Klyrosys, best digital agency portfolio" />
            <link rel="canonical" href="https://www.klyrosys.com/portfolio" />
            <script type="application/ld+json">
                {JSON.stringify(Klyrosys_PORTFOLIO_SCHEMA)}
              </script>
            </Helmet>
      {/* Hero Section */}
      <section
        className="relative h-100 md:h-140 flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${Port_image})`
        }}
      >

        

        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 ">Our Portfolio</h1>
          <p className="text-xl max-w-2xl mx-auto font-bold">
            Discover our successful digital marketing campaigns and creative solutions
          </p>
           <button onClick={downloadBrochure} className=" cursor-pointer mt-5 group px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          Our Case Study
          <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        </div>
      

      </section>

      {/* About Us Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">About Klyrosys Digital Marketing</h2>
          <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg mb-6">
           At Klyrosys, we merge creativity with data-driven digital marketing solutions to create outstanding results. Since 2015, we have enabled 200+ businesses to grow using tailored digital solutions.
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
           Our professional team excels in SEO, PPC, social media marketing, content creation, and web design—providing complete digital marketing solutions that deliver measurable ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          <div className="text-center p-6 bg-indigo-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <Target size={40} className="text-indigo-800" />
            </div>
            <h3 className="text-xl font-bold text-indigo-900 mb-2">Data-Driven Approach</h3>
            <p className="text-gray-600">We use advanced analytics to inform strategies and maximize ROI.</p>
          </div>

          <div className="text-center p-6 bg-indigo-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <Lightbulb size={40} className="text-indigo-800" />
            </div>
            <h3 className="text-xl font-bold text-indigo-900 mb-2">Creative Solutions</h3>
            <p className="text-gray-600">Innovative strategies tailored to your unique business needs.</p>
          </div>

          <div className="text-center p-6 bg-indigo-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <BarChart3 size={40} className="text-indigo-800" />
            </div>
            <h3 className="text-xl font-bold text-indigo-900 mb-2">Transparent Reporting</h3>
            <p className="text-gray-600">Clear, comprehensive reports so you see exactly how we're performing.</p>
          </div>

          <div className="text-center p-6 bg-indigo-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <Users size={40} className="text-indigo-800" />
            </div>
            <h3 className="text-xl font-bold text-indigo-900 mb-2">Dedicated Team</h3>
            <p className="text-gray-600">Your success is managed by experts who care about your growth.</p>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-16 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <div className="h-1 w-20 bg-white mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Discover</h3>
              <p>We analyze your business, competitors, and audience to identify opportunities.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Strategize</h3>
              <p>We develop a customized plan with clear objectives and KPIs.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Execute</h3>
              <p>Our team implements the strategy with precision and attention to detail.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Optimize</h3>
              <p>We continuously monitor performance and refine our approach for maximum results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Success Stories</h2>
          <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            We take pride in our results-driven approach. Browse through our portfolio to see how we've helped businesses grow their online presence.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-4 py-2 rounded-full transition-all ${activeFilter === category.id
                ? 'bg-indigo-800 text-white'
                : 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-105 cursor-pointer border border-gray-100"
              onClick={() => setSelectedProject(item)}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover "
                />
              </div>
             <div className="p-6 bg-white text-center">
  <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm mb-3">
    {categories.find(cat => cat.id === item.category)?.name}
  </span>
  <h3 className="text-xl font-bold text-indigo-900 mb-2 text-center">
    {item.title}
  </h3>
  <p className="text-gray-600 mb-4">{item.description}</p>
</div>

            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Meet Our Team</h2>
            <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Our talented team of digital marketing experts brings diverse skills and experience to deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md text-center p-6">
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-indigo-900 mb-1">{member.name}</h3>
                <p className="text-indigo-600 mb-3 flex justify-center">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <h3 className="text-4xl font-bold text-indigo-900 mb-2">250+</h3>
              <p className="text-gray-600 flex justify-center">Projects Completed</p>
            </div>
            <div className="p-6">
              <h3 className="text-4xl font-bold text-indigo-900 mb-2">98%</h3>
              <p className="text-gray-600 flex justify-center">Client Satisfaction</p>
            </div>
            <div className="p-6">
              <h3 className="text-4xl font-bold text-indigo-900 mb-2">15M+</h3>
              <p className="text-gray-600 flex justify-center">Revenue Generated for Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8 bg-indigo-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Let's discuss how we can help you achieve your business goals with our digital marketing expertise.
          </p>
          <button onClick={() => setIsPopupOpen(true)} className="bg-white text-indigo-900 px-6 py-3 rounded-full font-bold hover:bg-indigo-100 transition-colors">
            Get in Touch
          </button>
        </div>
      </section>

      {/* Project Modal */}
      
      <br />
<Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />

    </div>
  );
};

export default Portfolio;
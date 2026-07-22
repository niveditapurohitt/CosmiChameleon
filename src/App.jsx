import { useEffect, useRef } from 'react';
import Section from './components/Section';
import Expertise from './components/Expertise';
import HeroScrollSection from './components/HeroScrollSection';
import HorizontalScrollRail from './components/HorizontalScrollRail';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const progressBarRef = useRef();
  const cursorRef = useRef();
  const cursorStateRef = useRef({
    lastX: -1000,
    lastY: -1000,
    lastTime: 0,
    targetX: -1000,
    targetY: -1000,
    x: -1000,
    y: -1000
  });

  const expertiseServices = [
    {
      title: 'Website Development',
      icon: 'Layout',
      ctaLabel: 'Know More',
      tagline: 'High-performance digital experiences built to convert.',
      desc: 'Your website is more than just a digital presence-it is your primary conversion engine. A poorly designed or slow website does not just look bad; it actively costs you leads, trust, and revenue.',
      detailContent: 'We build high-performance websites engineered for speed, scalability, and conversion. Every element-from layout and design to backend architecture-is optimized to guide users toward action.\n\nOur approach combines modern UI/UX design with robust development practices. We ensure lightning-fast load times, mobile responsiveness, and SEO-ready structures that help your business rank and perform.',
      features: ['High-performance architecture', 'Scalable infrastructure', 'Conversion-focused design', 'AI-powered optimization', 'Ultra-fast load times', 'SEO Dominance'],
      benefits: 'A scalable, high-converting digital foundation that supports your growth and strengthens your brand presence in a competitive market.',
      useCases: 'Startups looking for a solid base, Enterprises scaling their digital footprint.'
    },
    {
      title: 'AI Custom Solutions',
      icon: 'Cpu',
      ctaLabel: 'Know More',
      tagline: 'Intelligent automation tailored to your business.',
      desc: 'Every business has unique challenges-and off-the-shelf tools rarely solve them effectively. We build systems tailored specifically to your goals.',
      detailContent: 'We analyze your processes to identify inefficiencies, bottlenecks, and opportunities for automation. From there, we design intelligent systems that streamline operations and reduce manual effort.\n\nOur development process ensures seamless integration with your existing tools and infrastructure, minimizing disruption while maximizing impact. We prioritize usability, performance, and long-term scalability.',
      features: ['AI Workflows', 'Custom Automations', 'Deep API Integrations', 'Predictive Analytics', 'Process Optimization', 'Natural Language Processing'],
      benefits: 'Transform your operations into an intelligent, efficient ecosystem that works faster, smarter, and more effectively.',
      useCases: 'SaaS platforms, Operations-heavy businesses, Data-driven organizations.'
    },
    {
      title: 'Lead Generation',
      icon: 'Target',
      ctaLabel: 'Know More',
      tagline: 'Fill your pipeline with high-quality leads.',
      desc: 'Consistent growth depends on high-quality leads. We build precision-driven systems designed to attract and convert your ideal audience.',
      detailContent: 'Our approach combines data-driven targeting, compelling messaging, and automated funnels. From cold outreach systems and AI chat funnels to landing page optimization, every component is designed to maximize conversion rates.\n\nWe also implement tracking and analytics to measure performance at every stage of the funnel, allowing for continuous optimization and predictable growth.',
      features: ['Targeted Ads Strategy', 'High-Converting Funnels', 'AI Lead Scoring', 'Automated Outreach', 'Conversion Tracking', 'Performance Analytics'],
      benefits: 'A predictable, scalable lead generation engine that fuels your sales pipeline and drives consistent business growth.',
      useCases: 'B2B Agencies, Real Estate, Professional Services, High-ticket E-commerce.'
    },
    {
      title: 'Social Media Marketing',
      icon: 'Megaphone',
      ctaLabel: 'Know More',
      tagline: 'Build authority and dominate attention.',
      desc: "In today's digital landscape, social media is about influence and brand positioning. We create strategic systems that go beyond posting.",
      detailContent: 'From content strategy and creative direction to audience targeting and performance optimization, every aspect is aligned with your business goals. We leverage data and insights to craft campaigns that resonate.\n\nAutomation and AI-driven tools are integrated to streamline content distribution and audience interaction, ensuring consistency while reducing manual effort.',
      features: ['Content Strategy', 'Strategic Engagement', 'Brand Positioning', 'Influencer Coordination', 'Community Management', 'Growth Tracking'],
      benefits: 'Dominate your niche and create a lasting digital presence that builds trust and drives meaningful engagement.',
      useCases: 'Consumer Brands, Personal Brands, Tech Startups, Lifestyle Services.'
    },
    {
      title: 'Mobile App Development',
      icon: 'Smartphone',
      ctaLabel: 'Know More',
      tagline: 'Powerful mobile experiences for modern users.',
      desc: 'Mobile apps are essential for seamless, on-the-go experiences. We develop custom applications tailored to your business model.',
      detailContent: 'Our apps are built with modern technologies, ensuring fast performance, intuitive interfaces, and cross-platform compatibility. Whether it is a customer-facing app or an internal tool, we focus on usability.\n\nWe integrate advanced features such as real-time data processing, AI-driven personalization, and secure payment systems, creating a future-ready solution.',
      features: ['iOS & Android Expertise', 'Native Performance', 'Intuitive UX Design', 'Secure API Integration', 'Real-time Processing', 'Scalable Architecture'],
      benefits: 'Strengthen customer relationships and improve accessibility in a rapidly evolving digital ecosystem.',
      useCases: 'Service-based startups, Logistics, Fintech, Educational Platforms.'
    }
  ];

  const proprietaryProducts = [
    {
      title: 'AI Voice Agent',
      icon: 'Mic',
      ctaLabel: 'View Details',
      tagline: 'Smart voice automation for inbound/outbound calls.',
      desc: 'Deliver real-time, human-like conversations at scale and eliminate communication gaps.',
      detailContent: 'Powered by advanced speech recognition, the system can handle both inbound and outbound calls with precision. It can qualify leads, answer queries, book appointments, and follow up-without requiring human intervention.\n\nThe real advantage lies in scalability. Whether it is handling 10 calls or 10,000, the system operates consistently without fatigue, ensuring no opportunity is missed.',
      features: ['Human-like conversations', 'Speech Recognition', 'Lead Qualification', '24/7 Availability', 'CRM Integration', 'Dynamic Flow Design'],
      benefits: 'Enhance customer experience while significantly reducing operational costs and driving revenue.',
      useCases: 'Customer Support, High-volume Sales, Appointment Booking.'
    },
    {
      title: 'CRM Dashboards',
      icon: 'BarChart',
      ctaLabel: 'View Details',
      tagline: 'Centralized business intelligence system.',
      desc: 'Transform scattered data into structured, actionable intelligence that drives decision-making.',
      detailContent: 'This system centralizes all critical business data into a single, intuitive interface. From lead tracking to performance metrics, everything is accessible in real time.\n\nCustomizable dashboards allow teams to focus on what matters most, while automation captures and visualizes data, eliminating manual reporting errors.',
      features: ['Centralized Intelligence', 'Real-time Visualization', 'Lead Tracking', 'Performance Metrics', 'Automated Reporting', 'Custom Layouts'],
      benefits: 'Faster decision-making, improved team alignment, and enhanced operational efficiency.',
      useCases: 'Sales Teams, Management, Marketing Departments, Operations.'
    },
    {
      title: 'Billing Software',
      icon: 'CreditCard',
      ctaLabel: 'View Details',
      tagline: 'Automated and scalable financial operations.',
      desc: 'Streamline and automate financial workflows, ensuring accuracy, scalability, and control.',
      detailContent: 'The system handles everything from invoice generation to subscription management and financial reporting. With automation at its core, you can eliminate repetitive tasks and reduce delays.\n\nIt supports scalable billing models suitable for both startups and enterprises, adapting to your specific pricing structures and billing needs.',
      features: ['Automated Invoicing', 'Subscription Management', 'Financial Reporting', 'Scalable Billing Models', 'Secure Payments', 'Multi-currency Support'],
      benefits: 'A smarter, faster, and more efficient financial system that supports business growth without complexity.',
      useCases: 'SaaS Products, Subscription Services, Agencies, Freelance Marketplaces.'
    },
    {
      title: 'Intelligent Chatbots',
      icon: 'MessageSquare',
      ctaLabel: 'View Details',
      tagline: 'AI-driven conversations that convert.',
      desc: 'Meet modern customer expectations with instant, personalized interactions that drive conversions.',
      detailContent: 'Our chatbots go beyond basic scripts. Powered by advanced AI, they understand intent and guide users through meaningful interactions like lead capture or appointment booking.\n\nDeployed across websites and messaging platforms, they ensure 24/7 availability and continuously learn from interactions to improve performance.',
      features: ['Intent Recognition', '24/7 Engagement', 'Automated Lead Capture', 'Platform Adaptability', 'Personalized Interaction', 'Strategic Growth Engine'],
      benefits: 'Increased efficiency, reduced operational costs, and a consistent communication experience across all touchpoints.',
      useCases: 'E-commerce, Service Websites, Real Estate, Support Portals.'
    }
  ];

  const dnaCards = [...expertiseServices, ...proprietaryProducts];

  const sections = [
    {
      title: 'Adapt. Transform. Dominate.',
      id: 'section-0',
      subtitle: 'The Evolution of Digital Marketing.',
      content: 'We build AI-powered marketing systems that evolve with your business. Like our adaptive strategies, our brands blend intelligence with stunning execution. Our focus is on long-term scalability and market dominance through deep technical integration.',
      cta: 'Inquire Now',
      ctaLink: '#section-contact',
      secondaryCta: 'Explore Services',
      secondaryCtaLink: '#section-services'
    },
    {
      title: 'Why Choose CosmiChameleon?',
      id: 'section-why',
      isServices: true,
      centeredLastRow: true,
      services: [
        { title: 'Strategies Built for You', icon: 'Zap', desc: 'Fully customized strategies aligned with your goals and industry. Flexible, scalable plans that evolve as your business grows.' },
        { title: 'Data-Driven Decisions', icon: 'BarChart', desc: 'Every action backed by analytics, insights, and tracking. Clear reporting to ensure transparency.' },
        { title: 'Creative Innovation', icon: 'Palette', desc: 'Unique ideas, modern design, and innovative campaigns. Strong brand storytelling that connects with the right audience.' },
        { title: 'Reliability', icon: 'Heart', desc: 'Dedicated support with clear communication at every stage. Fast execution and long-term collaboration mindset.' }
      ]
    },
    {
      title: 'About CosmiChameleon',
      id: 'section-about',
      content: 'Like a chameleon adapts to its environment, we adapt our marketing strategies to fit your unique business landscape. We are not just another marketing agency - we are your strategic partners in digital transformation.\n\nFounded on the principle that every business is unique, we craft personalized marketing solutions that evolve with your brand, ensuring you stay ahead of the competition in an ever-changing digital world.',
      isStats: true,
      stats: [
        { label: 'Projects Completed', value: '150+' },
        { label: 'Client Satisfaction', value: '98%' }
      ],
      centered: true,
      wider: true
    },
    {
      title: 'Marketing Insights',
      id: 'section-insights',
      subtitle: 'The latest in Social Media Marketing & AI Strategy',
      isServices: true,
      centeredLastRow: true,
      services: [
        { title: 'The Rise of AI in Ads', icon: 'TrendingUp', desc: 'Impact on ROI and predictive targeting with AI-driven algorithms.' },
        { title: 'Viral scaling strategy', icon: 'Users', desc: 'Understanding the psychological triggers that drive massive reach.' },
        { title: 'Short-Form Video mastery', icon: 'Share2', desc: 'Hooks and high-paced storytelling for TikTok, Reels, and Shorts.' },
        { title: 'Data-Driven Storytelling', icon: 'BookOpen', desc: 'Using analytics to identify narratives that resonate with audiences.' },
        { title: 'Platform Algorithm evolution', icon: 'Cpu', desc: 'Navigating discovery-based interest graphs in the 2026 shifts.' }
      ],
      centered: true
    },
    {
      title: 'Launch Your\nEvolution',
      id: 'section-contact',
      subtitle: 'Ready to dominate?',
      content: 'Let us build the future of your brand together with intelligence and stunning execution.',
      cta: 'Contact via WhatsApp',
      ctaLink: 'https://wa.me/message/GUX5ZJBUSJO4N1',
      centered: true
    }
  ];

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return undefined;

    const state = cursorStateRef.current;
    const xTo = gsap.quickTo(cursor, 'left', { duration: 0.32, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'top', { duration: 0.32, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      const now = performance.now();
      const hasHistory = state.lastTime > 0 && state.lastX > -999 && state.lastY > -999;
      const dx = hasHistory ? e.clientX - state.lastX : 0;
      const dy = hasHistory ? e.clientY - state.lastY : 0;
      const dt = Math.max(now - state.lastTime, 16);
      const velocity = hasHistory ? Math.min(Math.hypot(dx, dy) / dt, 3.2) : 0.28;
      const angle = Math.atan2(dy || 0.0001, dx || 0.0001);
      const drag = Math.min(velocity * 0.12, 0.28);
      const scaleX = 1 + velocity * 0.26;
      const scaleY = 1 - Math.min(velocity * 0.1, 0.18);

      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.lastTime = now;
      state.targetX = e.clientX;
      state.targetY = e.clientY;

      if (state.x < -900 || state.y < -900) {
        state.x = e.clientX;
        state.y = e.clientY;
      }

      cursor.style.setProperty('--cursor-velocity', velocity.toFixed(3));
      cursor.style.setProperty('--cursor-angle', `${angle}rad`);
      cursor.style.setProperty('--cursor-shift-x', `${(Math.cos(angle) * velocity * 11 + drag * 6).toFixed(1)}px`);
      cursor.style.setProperty('--cursor-shift-y', `${(Math.sin(angle) * velocity * 11 + drag * 3).toFixed(1)}px`);
      cursor.style.setProperty('--cursor-scale-x', scaleX.toFixed(3));
      cursor.style.setProperty('--cursor-scale-y', scaleY.toFixed(3));
    };

    window.addEventListener('mousemove', handleMouseMove);

    const followCursor = () => {
      const dx = state.targetX - state.x;
      const dy = state.targetY - state.y;
      state.x += dx * 0.12;
      state.y += dy * 0.12;

      xTo(state.x);
      yTo(state.y);
    };

    gsap.ticker.add(followCursor);

    gsap.to(progressBarRef.current, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: 'main',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(followCursor);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="app">
      <div className="progress-bar" ref={progressBarRef} />
      <div
        className="cursor-glow"
        ref={cursorRef}
        style={{ left: '-1000px', top: '-1000px' }}
      />

      <main className="cascade-main">
        <HeroScrollSection
          title={sections[0].title}
          subtitle={sections[0].subtitle}
          content={sections[0].content}
          cta={sections[0].cta}
          ctaLink={sections[0].ctaLink}
          secondaryCta={sections[0].secondaryCta}
          secondaryCtaLink={sections[0].secondaryCtaLink}
          videoSrc="/bg_desktop.mp4"
        />

        <HorizontalScrollRail dnaCards={dnaCards}>
          <Section index={1} {...sections[1]} />
          <Expertise
            sectionId="section-services"
            sectionTitle="Our Expertise"
            badgeText="Specialized Skills & Products"
            services={expertiseServices}
          />
          <Expertise
            sectionId="section-products"
            sectionTitle="Proprietary Products"
            badgeText="Specialized Skills & Products"
            services={proprietaryProducts}
          />
          {sections.slice(2).map((section, index) => (
            <Section
              key={index + 2}
              index={index + 2}
              {...section}
            />
          ))}
        </HorizontalScrollRail>
      </main>
    </div>
  );
};

export default App;

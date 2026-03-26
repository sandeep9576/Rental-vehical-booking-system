import React from 'react';
import { Headset, Car, Calendar, ShieldCheck } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    icon: <Car size={32} className="service-icon" />,
    title: "Premium Fleet",
    description: "Choose from a wide variety of high-end vehicles tailored for comfort and performance."
  },
  {
    icon: <Calendar size={32} className="service-icon" />,
    title: "Flexible Rentals",
    description: "Rent by the hour, day, week, or month with our adaptable booking options."
  },
  {
    icon: <ShieldCheck size={32} className="service-icon" />,
    title: "Full Insurance",
    description: "Enjoy peace of mind with our comprehensive vehicle insurance on every ride."
  },
  {
    icon: <Headset size={32} className="service-icon" />,
    title: "24/7 Support",
    description: "Our customer service team is available around the clock to assist you."
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section container animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <div className="services-header">
        <h2 className="services-title">Our Premium Services</h2>
        <p className="services-subtitle">Experience the ultimate convenience and luxury with our specialized offerings.</p>
      </div>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div key={index} className="service-card glass-panel group">
            <div className="icon-wrapper">
              {service.icon}
            </div>
            <h3 className="service-card-title">{service.title}</h3>
            <p className="service-card-desc">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

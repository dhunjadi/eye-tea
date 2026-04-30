import React from "react";
import { services } from "./_data/services";
import { process } from "./_data/process";
import PageHero from "../_components/ui/PageHero";

const Services = () => {
  return (
    <div className="flex flex-col flex-1 font-sans">
      <main className="flex flex-1 w-full flex-col">
        <PageHero
          title="Our Services"
          subtitle="Comprehensive IT solutions tailored to your business needs"
        />

        {/* What we offer */}
        <section className="bg-white py-20 flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              What We Offer
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto mb-16">
              From concept to deployment, we provide end-to-end solutions for
              your digital transformation
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="bg-muted flex-col rounded-2xl p-4"
                >
                  <div className="bg-linear-to-br from-primary to-secondary p-4 w-fit rounded-2xl mb-4">
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {service.description}
                  </p>
                  <ul className="list-disc list-inside list-accent marker:text-accent space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="bg-muted py-20 flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Our Process
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto mb-16">
              A streamlined approach to delivering exceptional results
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((item, index) => (
                <div key={index} className="relative">
                  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="text-5xl font-bold text-primary/20 mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Let's discuss */}
        <section className="py-20 bg-linear-to-br from-primary to-secondary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Let&apos;s Discuss Your Project
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Our team is ready to help you achieve your business goals
              </p>
              <button className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow">
                Schedule a Consultation
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Services;

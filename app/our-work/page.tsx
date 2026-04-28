import React from "react";
import { projects } from "./_data/projects";

const OurWork = () => {
  const stats = [
    { number: "150+", label: "Projects Delivered" },
    { number: "50+", label: "Happy Clients" },
    { number: "15+", label: "Countries Served" },
    { number: "98%", label: "Client Satisfaction" },
  ];
  return (
    <div className="flex flex-col flex-1 font-sans ">
      <main className="flex flex-1 w-full flex-col">
        <section className="bg-linear-to-br from-primary via-secondary to-accent py-20 text-white">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Work</h1>

            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Showcasing innovative solutions that have transformed businesses
              across industries
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center ">
                  <p className="text-4xl md:text-5xl text-primary font-bold mb-2">
                    {stat.number}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="bg-muted py-20 flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Featured Projects
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto mb-16">
              Explore our portfolio of successful projects that showcase our
              expertise and innovation
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
                >
                  <div
                    className={`h-48 bg-linear-to-br ${project.gradient} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-muted px-2 py-1 rounded text-xs text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Start your project */}
        <section className="py-20 bg-linear-to-br from-primary to-secondary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Let&apos;s create something amazing together
              </p>
              <button className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow">
                Get in Touch
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default OurWork;

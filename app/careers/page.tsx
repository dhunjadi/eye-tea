import React from "react";
import { perksAndBenefits } from "./_data/perksAndBenefits";
import { openPositions } from "./_data/openPositions";
import OpenPositionCard from "./_components/OpenPositionCard";
import { hiringProcess } from "./_data/hiringProcess";
import { Clock } from "lucide-react";
import HiringProcessCard from "./_components/HiringProcessCard";

const Careers = () => {
  return (
    <div className="flex flex-col flex-1 font-sans">
      <main className="flex flex-1 w-full flex-col">
        <section className="relative bg-linear-to-br from-primary via-secondary to-accent py-20 md:py-32 overflow-hidden">
          <h1 className="text-white text-4xl md:text-6xl font-bold text-center mx-auto mb-8">
            Join Our Team
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl text-center mx-auto px-4">
            Be part of a team that&apos;s shaping the future of technology
          </p>
        </section>

        {/* Why EyeTea */}
        <section className="bg-white py-20 flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Why EyeTea?
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
          </div>
        </section>

        {/* Perks */}
        <section className="bg-muted py-20 flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Perks & Benefits
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto mb-16">
              We invest in our people because they&apos;re our greatest asset
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {perksAndBenefits.map((perk) => (
                <div
                  key={perk.title}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="bg-linear-to-br from-primary to-secondary text-white w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                    {perk.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{perk.title}</h3>
                  <p className="text-muted-foreground">{perk.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positoins */}
        <section className="bg-white py-20 ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Open Positions
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto ">
              Find your next opportunity and make an impact
            </p>

            <div className="space-y-6 mt-16 w-full">
              {openPositions.map((position) => (
                <OpenPositionCard key={position.title} {...position} />
              ))}
            </div>
          </div>
        </section>

        {/* Hiring process */}
        <section className="bg-muted py-20 flex">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Our Hiring Process
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto mb-16">
              Transparent, efficient, and designed to help you succeed
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {hiringProcess.map((step) => (
                <HiringProcessCard key={step.step} {...step} />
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

export default Careers;

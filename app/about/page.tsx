import { Coffee, Eye } from "lucide-react";
import React from "react";
import { departments } from "./_data/departments";
import PageHero from "../_components/ui/PageHero";
import EmployeeCard from "./_components/EmployeeCard";

const About = () => {
  return (
    <div className="flex flex-col flex-1 font-sans">
      <main className="flex flex-1 w-full flex-col">
        <PageHero
          title="About EyeTea"
          subtitle="We are a passionate team of innovators, creators, and problem-solvers dedicated to delivering exceptional IT solutions"
        />

        <section className="bg-white py-20 flex">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-left">
              <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4">
                Our Story
              </h2>

              <p className="max-w-2xl mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>

              <p className="max-w-2xl mb-4">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>

              <p className="max-w-2xl mb-4">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo.
              </p>
            </div>

            <div className="bg-linear-to-br from-primary to-secondary flex-col rounded-2xl p-8 text-white">
              <div className="flex items-center gap-4 my-4">
                <Eye />
                <h3 className=" text-2xl font-bold">Our Mission</h3>
              </div>

              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Minima, at! Voluptate ut quibusdam ipsum praesentium illo
                perferendis.
              </p>

              <div className="flex-col items-center gap-4 my-4">
                <div className="flex items-center gap-4 my-4">
                  <Coffee />
                  <h3 className=" text-2xl font-bold">Our Values</h3>
                </div>

                <ul className="list-disc list-inside list-accent marker:text-accent space-y-3">
                  <li>Velit nunc gravida sapien.</li>
                  <li>Turpis integer aliquet risus.</li>
                  <li>Magna curae feugiat dictum.</li>
                  <li>Luctus primis orci habitant.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-muted py-20 flex-col items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 text-center">
              Meet Our Team
            </h2>

            <p className="text-muted-foreground max-w-2xl text-center mx-auto mb-16">
              Talented individuals working together to create extraordinary
              results
            </p>

            <div className="space-y-16">
              {departments.map((department, deptIndex) => (
                <div key={deptIndex}>
                  <h3 className="text-2xl font-bold mb-8 text-primary">
                    {department.name}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {department.employees.map((employee, i) => (
                      <EmployeeCard key={i} {...employee} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;

import { Building } from "lucide-react";
import Coffee from "./_components/Coffee";
import Eye from "./_components/Eye";
import WayOfWorkCard from "./_components/WayOfWorkCard";
import ContactForm from "./_components/ContactForm";
import { wayOfWorkItems } from "./_data/wayOfWork";
import { contactInfo } from "./_data/contactInfo";
import { reviews } from "./_data/reviews";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 font-sans">
      <main className="flex flex-1 w-full flex-col">
        {/* Hero */}
        <section className="relative h-[50vh] bg-linear-to-br from-primary via-secondary to-accent py-20 md:py-32 overflow-hidden">
          <Eye />
          <h1 className="text-white text-4xl md:text-6xl font-bold text-center mx-auto mb-8">
            Vision Meets Innovation
          </h1>
          <Coffee />

          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl text-center mx-auto">
            We blend clarity and creativity to brew exceptional IT solutions for
            your business
          </p>
        </section>

        {/* Way of Work */}
        <section className="bg-white py-20 flex flex-col justify-center items-center text-primary px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center flex flex-col items-center">
              <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 ">
                Our Way of Work
              </h2>
              <p className="text-muted-foreground max-w-2xl text-center">
                A proven methodology that ensures quality, transparency, and
                success at every stage of your project
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {wayOfWorkItems.map((item) => (
                <WayOfWorkCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* References */}
        <section className="bg-muted py-20 flex flex-col justify-center items-center text-primary px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center flex flex-col items-center">
              <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 ">
                Trusted By Industry Leaders
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:flex gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-center items-center bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-md hover:scale-110 transform transition-transform duration-300 "
                >
                  <span className="text-4xl mb-2">
                    <Building />
                  </span>
                  <span className="text-sm font-semibold">Company {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-white py-20 flex flex-col justify-center items-center text-primary px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center flex flex-col items-center">
              <h2 className="text-3xl text-primary md:text-4xl font-bold mb-4 ">
                What Our Clients Say
              </h2>

              <p className="text-muted-foreground max-w-2xl text-center">
                Don&apos;t just take our word for it - hear from the businesses
                we&apos;ve helped transform
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-center items-baseline bg-muted p-6 rounded-xl text-left shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-2"
                >
                  <span className="text-xl mb-4">⭐⭐⭐⭐⭐</span>
                  <em className="mb-4">{review.text}</em>

                  <div className="border-t border-border pt-4 w-full">
                    <strong>{review.name}</strong>
                    <p className="text-sm text-muted-foreground">
                      {review.position}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-linear-to-br from-primary  to-secondary py-20 flex flex-col justify-center items-center text-white px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center flex flex-col items-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 ">
                Get in touch
              </h2>

              <p className=" max-w-2xl text-center">
                Ready to start your next project? We&apos;d love to hear from
                you
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      {item.icon}
                    </div>
                    <div className="flex flex-col">
                      <strong>{item.label}</strong> <span>{item.content}</span>
                    </div>
                  </div>
                ))}
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

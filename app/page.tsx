import {
  Lightbulb,
  Code2,
  CheckCircle2,
  Rocket,
  Building,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Coffee from "./_components/Coffee";
import Eye from "./_components/Eye";
import WayOfWorkCard from "./_components/WayOfWorkCard";

export default function Home() {
  const wayOfWorkCards = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Discovery",
      description:
        "We listen to your needs and analyze your business requirements to create a comprehensive project roadmap.",
    },
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Development",
      description:
        "Our expert team builds your solution using cutting-edge technologies and industry best practices.",
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Testing",
      description:
        "Rigorous quality assurance ensures your product is bug-free and performs optimally.",
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Deployment",
      description:
        "We launch your product and provide ongoing support to ensure its success.",
    },
  ];

  const reviews = [
    {
      name: "Sarah Johnson",
      position: "CTO, Company 1",
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua nunc.",
    },
    {
      name: "Michael Chen",
      position: "CEO, Company 2",
      text: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      name: "Emily Rodriguez",
      position: "Product Manager, Company 3",
      text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident!",
    },
  ];

  const contactInfo = [
    { icon: <Mail />, label: "E-mail", content: "info@eyetea.hr" },
    { icon: <Phone />, label: "Phone", content: "+385 1 2345-678" },
    {
      icon: <MapPin />,
      label: "Location",
      content: "Trg bana Josipa Jelačića 123, 10000 Zagreb",
    },
  ];

  return (
    <div className="flex flex-col flex-1 font-sans">
      <main className="flex flex-1 w-full flex-col">
        {/* Hero */}
        <section className="relative h-[50vh] bg-linear-to-br from-primary via-secondary to-accent py-20 md:py-32 overflow-hidden">
          <Eye />
          <h1 className="text-4xl md:text-6xl font-bold text-center mx-auto mb-8">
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
              {wayOfWorkCards.map((item) => (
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
                  className="flex flex-col justify-center items-center bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow"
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
                  className="flex flex-col justify-center items-baseline bg-muted p-6 rounded-xl text-left shadow-sm hover:shadow-md transition-shadow"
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
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-lg">{item.icon}</div>
                  <div className="flex flex-col">
                    <strong>{item.label}</strong> <span>{item.content}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

import Coffee from "./_components/Coffee";
import Eye from "./_components/Eye";

export default function Home() {
  return (
    <div className="flex flex-col flex-1  font-sans ">
      <main className="flex flex-1 w-full flex-col     ">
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
      </main>
    </div>
  );
}

import React from "react";

type PageHeroProps = {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
};

const PageHero = ({ title, subtitle, children }: PageHeroProps) => {
  return (
    <section className="relative bg-linear-to-br from-primary via-secondary to-accent py-20 md:py-32 overflow-hidden">
      {children}

      <h1 className="text-white text-4xl md:text-6xl font-bold text-center mx-auto mb-8">
        {title}
      </h1>
      <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl text-center mx-auto px-4">
        {subtitle}
      </p>
    </section>
  );
};

export default PageHero;

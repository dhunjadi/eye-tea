import Link from "next/link";
import { openPositions } from "../_data/openPositions";
import { ArrowLeft, Briefcase, Clock, MapPin } from "lucide-react";

const JobDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const jobId = (await params).id;
  const job = openPositions.find((item) => item.id === jobId);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-linear-to-br from-primary via-[#2d6049] to-accent py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/careers"
            className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Careers
          </Link>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {job?.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-white/90">
              <div className="flex items-center">
                <Briefcase className="w-5 h-5 mr-2" />
                {job?.department}
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                {job?.location}
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                {job?.type}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Position Details */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">About the Role</h2>
              <p className="text-foreground">{job?.description}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Responsibilities</h2>
              <ul className="space-y-3">
                {job?.responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary mr-3 mt-1">▸</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job?.requirements.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary mr-3 mt-1">▸</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Nice to Have</h2>
              <ul className="space-y-3">
                {job?.niceToHave.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-secondary mr-3 mt-1">▸</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/*  Form */}
          <div className="lg:col-span-1"></div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;

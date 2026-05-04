import { Briefcase, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import React from "react";

type OpenPositionCardProps = {
  id: string;
  title: string;
  description: string;
  department: string;
  location: string;
  type: string;
};

const OpenPositionCard = ({
  id,
  title,
  description,
  department,
  location,
  type,
}: OpenPositionCardProps) => {
  return (
    <div className="bg-linear-to-r from-white to-muted p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-l-4 border-primary group">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="flex-1 mb-4 md:mb-0">
          <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4">{description}</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center text-foreground">
              <Briefcase className="w-4 h-4 mr-2 text-primary" />
              {department}
            </div>
            <div className="flex items-center text-foreground">
              <MapPin className="w-4 h-4 mr-2 text-primary" />
              {location}
            </div>
            <div className="flex items-center text-foreground">
              <Clock className="w-4 h-4 mr-2 text-primary" />
              {type}
            </div>
          </div>
        </div>
        <Link
          href={`/careers/${id}`}
          className="bg-linear-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow whitespace-nowrap"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
};

export default OpenPositionCard;

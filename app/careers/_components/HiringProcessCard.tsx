import { Clock } from "lucide-react";
import React from "react";

type HiringProcessCardProps = {
  step: string;
  title: string;
  description: string;
  duration: string;
};

const HiringProcessCard = ({
  step,
  title,
  description,
  duration,
}: HiringProcessCardProps) => {
  return (
    <div className="relative bg-white p-6 rounded-xl shadow-lg">
      <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-12 h-12 bg-linear-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
        {step}
      </div>
      <div className="mt-4">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-3">{description}</p>
        <div className="flex items-center text-sm text-primary font-semibold">
          <Clock className="w-4 h-4 mr-2" />
          {duration}
        </div>
      </div>
    </div>
  );
};

export default HiringProcessCard;

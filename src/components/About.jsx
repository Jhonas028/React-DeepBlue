import React from "react";
import { Waves } from "lucide-react";
import metrics from "../json/metrics.json";

const about = () => {
  return (
    <section id="About" className="py-20 bg-cyan-50 text-center">
      <div className="container flex flex-col items-center">
        {/* Icon */}
        <div className="bg-primary rounded-full p-4 mb-6">
          <Waves className="w-8 h-8 text-white" />
        </div>

        {/* Title */}
        <h2 className="text-text-primary mb-4">About DeepBlue</h2>

        {/* Description */}
        <p className="text-text-secondary max-w-2xl text-base leading-relaxed mb-12">
          DeepBlue is a community of ocean enthusiasts, marine biologists, and
          conservationists dedicated to sharing the wonders of our blue planet.
          Founded in 2020, we've grown to a community of over 15,000 readers who
          care deeply about marine life and ocean conservation.
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-2xl">
          {metrics.map((metric, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <span className="text-4xl font-bold text-primary">
                {metric.value}
              </span>
              <span className="text-sm text-text-muted">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default about;

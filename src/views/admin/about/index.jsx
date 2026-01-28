import React from "react";
import Card from "components/card";

export default function About() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Card extra="p-6">
        <p className="text-2xl font-bold text-navy-700 dark:text-white">About</p>
        <p className="mt-2 text-sm font-medium text-gray-600">
          This dashboard analyzes the Electric Vehicle (EV) population dataset and presents key adoption, technology, and
          market insights in a compact, decision-friendly format.
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card extra="p-6">
          <p className="text-base font-bold text-navy-700 dark:text-white">What you can explore</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-medium text-gray-600">
            <li>Growth of registrations across model years</li>
            <li>BEV vs PHEV adoption split</li>
            <li>Market leaders by manufacturer</li>
            <li>Range maturity across the fleet</li>
            <li>CAFV eligibility coverage</li>
          </ul>
        </Card>
        <Card extra="p-6">
          <p className="text-base font-bold text-navy-700 dark:text-white">Tech stack (template)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["React", "Tailwind", "ApexCharts", "React Router"].map((t) => (
              <span key={t} className="rounded-full bg-lightPrimary px-3 py-1 text-xs font-bold text-brand-500">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm font-medium text-gray-600">
            Data is loaded from a local CSV file and processed client-side to keep the project self-contained.
          </p>
        </Card>
      </div>
    </div>
  );
}


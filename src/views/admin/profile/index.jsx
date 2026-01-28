import React from "react";
import Card from "components/card";

export default function Profile() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Card extra="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white">
              <span className="text-lg font-bold">JD</span>
            </div>
            <div>
              <p className="text-xl font-bold text-navy-700 dark:text-white">John Doe</p>
              <p className="text-sm font-medium text-gray-600">Data Analyst • EV Insights</p>
            </div>
          </div>
          <button className="linear rounded-xl bg-brand-500 px-4 py-2 text-sm font-bold text-white transition duration-200 hover:bg-brand-600">
            Edit profile
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card extra="p-6">
          <p className="text-base font-bold text-navy-700 dark:text-white">About</p>
          <p className="mt-2 text-sm font-medium text-gray-600">
            Analyst focused on EV adoption, charging infrastructure, and policy incentives. Builds dashboards that translate
            messy datasets into crisp, decision-ready narratives.
          </p>
        </Card>
        <Card extra="p-6">
          <p className="text-base font-bold text-navy-700 dark:text-white">Recent Activity</p>
          <div className="mt-3 space-y-3">
            {[
              { t: "Updated EV KPI definitions", d: "2 hours ago" },
              { t: "Reviewed top-make distribution", d: "Yesterday" },
              { t: "Generated snapshot report", d: "3 days ago" },
            ].map((a) => (
              <div key={a.t} className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3 last:border-0">
                <p className="text-sm font-bold text-navy-700 dark:text-white">{a.t}</p>
                <p className="text-xs font-medium text-gray-600">{a.d}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import ResponsiveFrame from "@/components/ResponsiveFrame";

export default function DashboardPage() {
  // Dashboard configuration - easy to add more dashboards in the future
  const dashboards = [
    {
      id: "tokyo-2025",
      name: "World Athletics Championships 2025 – Tokyo",
      url: "https://public.tableau.com/views/WorldAthleticsChampionships2025Tokyo/WorldAthleticsChampionships2025Tokyo?:embed=yes&:showVizHome=no&:host_url=https%3A%2F%2Fpublic.tableau.com%2F&:embed_code_version=3&:tabs=no&:toolbar=yes&:animate_transition=yes&:display_static_image=no&:display_spinner=yes&:display_overlay=yes&:display_count=yes&:language=en-US",
      description: "Comprehensive analysis of the World Athletics Championships held in Tokyo, 2025. This interactive dashboard provides insights into athlete performance, medal standings, event records, and comparative statistics across participating nations."
    },
    // Example working dashboard for testing:
    {
      id: "sample-superstore",
      name: "Sample Superstore Dashboard (Test)",
      url: "https://public.tableau.com/views/RegionalSampleWorkbook/Storms?:embed=yes&:showVizHome=no&:display_count=yes&:display_static_image=no&:bootstrap=no&:tabs=no&:toolbar=yes",
      description: "A sample Tableau Public dashboard to test if embedding is working correctly. This is a publicly available dashboard that should load without issues."
    },
    // Add future dashboards here:
    // {
    //   id: "dashboard-2",
    //   name: "Another Dashboard",
    //   url: "https://public.tableau.com/...",
    //   description: "Description of the second dashboard"
    // }
  ];

  const [selectedDashboard, setSelectedDashboard] = useState(dashboards[0]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {selectedDashboard.name}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
            {selectedDashboard.description}
          </p>
        </div>

        {/* Dashboard Selector - for future multiple dashboards */}
        {dashboards.length > 1 && (
          <div className="mb-6">
            <label htmlFor="dashboard-select" className="block text-sm font-medium text-gray-700 mb-2">
              Select Dashboard:
            </label>
            <select
              id="dashboard-select"
              value={selectedDashboard.id}
              onChange={(e) => {
                const dashboard = dashboards.find(d => d.id === e.target.value);
                if (dashboard) setSelectedDashboard(dashboard);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
            >
              {dashboards.map((dashboard) => (
                <option key={dashboard.id} value={dashboard.id}>
                  {dashboard.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Embedded Tableau Dashboard */}
        <div className="mb-8">
          <ResponsiveFrame
            src={selectedDashboard.url}
            title={selectedDashboard.name}
            aspectRatio="16/10"
          />
        </div>

        {/* Instructions for future use */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            How to Add More Dashboards
          </h3>
          <div className="space-y-3 text-sm text-blue-800">
            <p>
              To add additional dashboards, edit the <code className="bg-blue-100 px-2 py-1 rounded">dashboards</code> array 
              in <code className="bg-blue-100 px-2 py-1 rounded">app/dashboard/page.tsx</code>.
            </p>
            <div className="bg-blue-100 rounded p-3">
              <p className="font-semibold mb-2">Getting the correct Tableau URL:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Go to your Tableau Public dashboard</li>
                <li>Click the "Share" button</li>
                <li>Copy the link from the "Link" section</li>
                <li>Add <code>?:embed=yes</code> to the end of the URL</li>
              </ol>
              <p className="mt-2 text-xs">
                Example: <code className="text-xs break-all">https://public.tableau.com/views/YourWorkbook/Dashboard?:embed=yes</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


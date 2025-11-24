"use client";

import { useState } from "react";

interface ResponsiveFrameProps {
  src: string;
  title: string;
  aspectRatio?: string; // e.g., "16/9" or "4/3"
}

/**
 * ResponsiveFrame component for embedding Tableau dashboards
 * Maintains aspect ratio and adjusts to screen size
 */
export default function ResponsiveFrame({ 
  src, 
  title, 
  aspectRatio = "16/9" 
}: ResponsiveFrameProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Responsive container that maintains aspect ratio */}
      <div 
        className="relative w-full"
        style={{ paddingBottom: `calc(100% / (${aspectRatio}))` }}
      >
        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading dashboard...</p>
            </div>
          </div>
        )}

        {/* Error state */}
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-50 p-8">
            <div className="text-center max-w-md">
              <div className="text-red-600 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                Unable to Load Dashboard
              </h3>
              <p className="text-sm text-red-700 mb-4">
                The Tableau dashboard failed to load. This might be because:
              </p>
              <ul className="text-xs text-left text-red-600 space-y-1 mb-4">
                <li>• The dashboard URL is incorrect</li>
                <li>• The dashboard is not publicly accessible</li>
                <li>• Embedding is disabled for this dashboard</li>
                <li>• Network connectivity issues</li>
              </ul>
              <button
                onClick={() => {
                  setHasError(false);
                  setIsLoading(true);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        <iframe
          src={src}
          title={title}
          className="absolute top-0 left-0 w-full h-full border-0"
          allowFullScreen
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        />
      </div>
    </div>
  );
}


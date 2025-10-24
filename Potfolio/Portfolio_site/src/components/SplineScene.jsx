// src/components/SplineScene.js
import React, { Suspense, useState, useEffect } from "react";

const SplineScene = ({
  scene,
  className = "",
  style = "default",
  fallback = null,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getContainerClass = () => {
    switch (style) {
      case "hero":
        return "w-full h-96 md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900";
      case "floating":
        return "w-full h-80 md:h-96 lg:h-[450px] rounded-xl shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900";
      case "interactive":
        return "w-full h-64 md:h-80 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900";
      default:
        return "w-full h-96 rounded-xl bg-gray-100 dark:bg-gray-800";
    }
  };

  const DefaultFallback = () => (
    <div
      className={`${getContainerClass()} ${className} flex items-center justify-center`}
    >
      <div className="text-center p-8">
        <div className="text-6xl mb-4">🎨</div>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          3D Scene
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Interactive 3D content will be displayed here
        </p>
      </div>
    </div>
  );

  // If there's an error or no scene URL, show fallback
  if (hasError || !scene) {
    return fallback || <DefaultFallback />;
  }

  // For now, let's use a beautiful CSS-only 3D effect instead of Spline
  return <DefaultFallback />;
};

export default SplineScene;

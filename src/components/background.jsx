import React from "react";

export default function BackgroundAnimation() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Neon gradient background */}
      <div className="w-full h-full bg-gradient-to-br from-black via-purple-800 to-black animate-pulse opacity-80"></div>

      {/* Optional floating blobs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 opacity-30 rounded-full filter blur-3xl animate-blob"></div>
      <div className="absolute bottom-32 right-32 w-96 h-96 bg-pink-500 opacity-30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
    </div>
  );
}

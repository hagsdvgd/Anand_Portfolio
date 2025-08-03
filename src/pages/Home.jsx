import Spline from "@splinetool/react-spline";

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow- bg-gradient-to-br from-purple-100 via-pink-150 to-yellow-100 animate-gradient">
      {/* Animated colorful gradient using tailwind + custom animation */}
      <style jsx>{`
        .animate-gradient {
          background-size: 500% 5000%;
          animation: gradientShift 15s ease infinite;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 100%;
          }
          50% {
            background-position: 200% 200%;
          }
          100% {
            background-position: 200% 50%;
          }
        }
      `}</style>

      <Spline scene="https://prod.spline.design/be02ZlxJ9MgMaF2R/scene.splinecode" />
      

      <div className="absolute top-1 right-100 w-full h-20 flex items-center justify-top z-5">
        <h1 className="text-white text-4xl md:text-2xl lg:text-2xl font-extrabold px-4 py-6 rounded-3xl backdrop-blur-md bg-white/10 border border-white/30 shadow-xl drop-shadow-lg transition duration-500 ease-in-out hover:scale-100">
        Imagine. Develop. Deploy.


        </h1>
      </div>
    </div>
  );
}

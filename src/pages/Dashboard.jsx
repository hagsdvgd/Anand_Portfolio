import { useEffect, useState } from "react";
import Spline from "@splinetool/react-spline";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() =>
    
    
    {
    setUsers([


      
      { name: "Anand Kumar", email: "anandkumar83838788@gmail.com" },
    ]);
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="relative w-half h-screen bg-gradient-to-br from-black via-gray-200 to-indigo-200 text-white dark:text-white  transition duration-300">
        {/* 3D Background */}
        <Spline scene="https://prod.spline.design/rXG7Lp15SHLtCUTB/scene.splinecode" />

      {/* 🔧 Sidebar Navigation */}
        <div className="absolute top-5 left-5 w-24 bg-black/50 backdrop-blur-md rounded-xl shadow-lg z-20 p-4">
         
        
        </div>

        {/* 🧠 Main Content */}
        <div className="absolute top-14 left-16 right-0 h-full p-4 z-10">
          <h2 className="text-4xl font-extrabold neon-glow mb-4">
            🧑‍💻 MERN Stack Developer
          </h2>

          {/* 🧊 Glowing Skill Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <div className="glass-card">
              <h3 className="text-lg font-semibold">HTML</h3>
              <p className="text-xl font-bold mt-2">⚡️ Expert</p>
            </div>
            <div className="glass-card">
              <h3 className="text-lg font-semibold">CSS</h3>
              <p className="text-xl font-bold mt-2">🎨 Advanced</p>
            </div>
            <div className="glass-card">
              <h3 className="text-lg font-semibold">JavaScript</h3>
              <p className="text-xl font-bold mt-2">💻 Pro</p>
            </div>
          </div>

          {/* 👤 Developer Info Table */}
          <div className="overflow-x-auto bg-white/10 rounded-xl border border-white/20 shadow-lg p-6">
            <table className="w-full text-left text-sm">
              <thead className="bg-gradient-to-r from-purple-200/50 via-indigo-100/40 to-gray-200 text-white">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Skills</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <tr
                    key={i}
                    className="hover:bg-white/10 transition duration-150"
                  >
                    <td className="p-4">{user.name}</td>
                    <td className="p-4">{user.email}</td>
                    <td className="p-4">{user.role}</td>
                    <td className="p-4">{user.skills}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ✨ Neon + Glass Effects */}
        <style jsx>{`
          .neon-glow {
            text-shadow: 0 0 12px #9333ea, 0 0 24px #7c3aed;
          }
          .glass-card {
            background: linear-gradient(
              175deg,
              rgba(255, 255, 255, 0.05),
              rgba(255, 255, 255, 0.1)
            );
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 1rem;
            padding: 1.5rem;
            backdrop-filter: blur(12px);
            box-shadow: 0 0 20px rgba(124, 58, 237, 0.2);
            transition: all 0.3s ease-in-out;
          }
          .glass-card:hover {
            transform: translateY(-4px) scale(1.02);
            box-shadow: 0 0 30px rgba(124, 58, 237, 0.6);
          }
        `}</style>
      </div>
    </div>
  );
}

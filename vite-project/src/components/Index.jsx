import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Index = () => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.3),transparent)] animate-slow-pulse"></div>
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 mb-4 animate-slow-bounce">Welcome to Smart Draw & Play</h1>
        <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">An AI-powered fun & learning platform for kids. Explore your creativity and enjoy interactive learning!</p>
        <div className="flex justify-center gap-6">
          <Link
            to="/screen"
            className="bg-gradient-to-r from-pink-400 to-purple-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-pink-400/50 transform hover:scale-105 transition-all duration-300"
          >
            Try Screen Mode
          </Link>
          <Link
            to="/camera"
            className="bg-gradient-to-r from-green-400 to-green-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-green-400/50 transform hover:scale-105 transition-all duration-300"
          >
            Try Paper Mode
          </Link>
        </div>
      </section>

      {/* How It Works Section */}
            <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-t-3xl">
      <section className="py-16 px-4 text-center  ">
        <h2 className="text-3xl font-bold text-purple-700 mb-8">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-gradient-to-tr from-pink-300 to-pink-400 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform">
            <div className="text-4xl mb-4 animate-spin-slow">✏️</div>
            <p className="text-gray-800 font-medium">Draw something fun!</p>
          </div>
          <div className="p-6 bg-gradient-to-tr from-purple-300 to-purple-400 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform">
            <div className="text-4xl mb-4 animate-slow-pulse">🤖</div>
            <p className="text-gray-800 font-medium">AI guesses your doodle</p>
          </div>
          <div className="p-6 bg-gradient-to-tr from-green-300 to-green-400 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform">
            <div className="text-4xl mb-4 animate-slow-bounce">💡</div>
            <p className="text-gray-800 font-medium">Get cool suggestions</p>
          </div>
          <div className="p-6 bg-gradient-to-tr from-yellow-300 to-yellow-400 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform">
            <div className="text-4xl mb-4 animate-ping-slow">🎮</div>
            <p className="text-gray-800 font-medium">Play games & stories</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}

      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-8">Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-gradient-to-tr from-pink-200 to-pink-300 rounded-lg shadow-md p-4 flex justify-center items-center h-48 text-purple-400 hover:scale-105 transform transition-transform duration-300">Add Image 1</div>
          <div className="bg-gradient-to-tr from-purple-200 to-purple-300 rounded-lg shadow-md p-4 flex justify-center items-center h-48 text-purple-400 hover:scale-105 transform transition-transform duration-300">Add Image 2</div>
          <div className="bg-gradient-to-tr from-blue-200 to-blue-300 rounded-lg shadow-md p-4 flex justify-center items-center h-48 text-purple-400 hover:scale-105 transform transition-transform duration-300">Add Image 3</div>
        </div>
      </section>
</div>
      {/* Team Section */}
      <section className="py-16 px-4 text-center bg-gradient-to-tl from-blue-50 to-purple-50 rounded-t-3xl">
        <h2 className="text-3xl font-bold text-purple-700 mb-8">Meet Our Team</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {[
            { name: "Vishal Pal", img: "team/vishal.jpg", border: "border-pink-300" },
            { name: "Yuvraj Arora", img: "team/yuvraj.jpg", border: "border-purple-300" },
            { name: "Vrinda Sharma", img: "team/vrinda.jpg", border: "border-blue-300" },
            { name: "Prabhleen Kaur", img: "team/prabhleen.jpg", border: "border-green-300" },
            { name: "Navya Modi", img: "team/navya_modi.jpg", border: "border-yellow-300" },
          ].map((member, idx) => (
            <div key={idx} className="flex flex-col items-center hover:scale-105 transform transition-transform duration-300">
              <img src={member.img} alt={member.name} className={`w-24 h-24 rounded-full object-cover mb-2 border-4 ${member.border}`} />
              <p className="font-semibold text-gray-800">{member.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
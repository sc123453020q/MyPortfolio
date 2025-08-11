import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-[#0E0E0E] text-white">
      {/* Navbar height handled by parent */}
      
      {/* Hero Section (50%) */}
      <section className="flex flex-1 items-center justify-between px-8 md:px-20 relative">
        {/* Left Side */}
        <div className="max-w-lg">
          <p className="text-yellow-400 text-sm font-semibold">Hello, I'm</p>
          <h1 className="text-5xl font-extrabold mt-2">
            Saraswata <span className="text-yellow-400">Chatterjee</span>
          </h1>
          <h2 className="text-4xl font-semibold mt-2">A Student</h2>
          <p className="text-gray-400 mt-4 text-sm leading-relaxed">
            {/*Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus
            eligendi laboriosam culpa, optio possimus quae necessitatibus
            voluptates, quidem ullam alias maiores.*/}
          </p>
          <div className="flex gap-4 mt-6 text-white">
            <a href="https://github.com/sc123453020q" className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-yellow-400 hover:text-black">
              <FaGithub size={14} />
            </a>
            <a href="https://www.linkedin.com/in/saraswata-chatterjee-b560972b3/" className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-yellow-400 hover:text-black">
              <FaLinkedinIn size={14} />
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-yellow-400 hover:text-black">
              <FaInstagram size={14} />
            </a>
          </div>
        </div>

        {/* Right Side with gradient blob */}
        <div className="relative flex justify-center items-center">
          {/* Gradient blob background */}
          <div className="absolute w-[350px] h-[350px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-[50%_40%_60%_50%/60%_40%_50%_50%] blur-2xl -z-10"></div>
          <img
            src="{myimg}" // replace with transparent PNG
            alt="profile"
            className="w-[300px] h-[300px] object-cover rounded-full"
          />
        </div>
      </section>

      {/* Stats Section (30%) */}
      <section className="grid grid-cols-2 md:grid-cols-4 text-center py-8 border-t border-white/10">
        <div>
          <h3 className="text-3xl font-bold">19</h3>
          <p className="text-gray-400 text-sm">Age</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">3</h3>
          <p className="text-gray-400 text-sm">Hackathons</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">5</h3>
          <p className="text-gray-400 text-sm">Completed Projects</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">7.995</h3>
          <p className="text-gray-400 text-sm">YGPA</p>
        </div>
      </section>
    </div>
  );
}

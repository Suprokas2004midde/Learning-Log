import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import SplineScene from "./SplineScene";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center section-padding pt-20 relative overflow-hidden"
    >
      {/* Background 3D Scene */}
      <div className="absolute inset-0 z-0">
        <SplineScene
          scene="https://prod.spline.design/SHwBUrmAViEHO8tb/scene.splinecode" // Replace with your Spline URL
          style="hero"
          className="opacity-30 dark:opacity-40"
        />
      </div>

      {/* Content */}
      <div className="container-custom text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Profile Section with Floating 3D Object */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-2 lg:order-1"
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-radial from-primary-600 via-primary-500 to-primary-800 bg-clip-text text-transparent">
                Suprokas Midde
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 font-medium">
                Full Stack Developer
              </p>

              <p className="text-lg text-gray-700 dark:text-gray-300 mb-12 leading-relaxed">
                Passionate Computer Science student at Budge Budge Institute of
                Technology, driven by an insatiable curiosity for emerging
                technologies and innovative problem-solving.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8">
                <a href="#projects" className="btn-primary animate-glow">
                  View My Work
                </a>
                <a href="/resume.pdf" download className="btn-secondary">
                  <Download size={20} />
                  Resume
                </a>
              </div>
            </motion.div>

            {/* Interactive 3D Object */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="order-1 lg:order-2"
            >
              <SplineScene
                scene="https://prod.spline.design/SHwBUrmAViEHO8tb/scene.splinecode" // Replace with your floating object URL
                style="floating"
                className="animate-float"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex justify-center space-x-6 mb-12"
          >
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:scale-110 transform duration-300"
            >
              <Github size={24} />
            </a>
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:scale-110 transform duration-300"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#contact"
              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:scale-110 transform duration-300"
            >
              <Mail size={24} />
            </a>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="inline-block text-gray-400 hover:text-primary-600 transition-colors animate-bounce"
          >
            <ArrowDown size={32} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import SplineScene from "./SplineScene";

const About = () => {
  return (
    <section
      id="about"
      className="section-padding bg-white dark:bg-gray-800 relative"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Passionate Developer & Lifelong Learner
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
              I'm a dedicated Full Stack Developer and Computer Science student
              with an unwavering passion for technology and innovation.
              Currently pursuing my B.Tech in Computer Science Engineering at
              Budge Budge Institute of Technology, I maintain a strong academic
              record with a GPA of 7.41.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
              My journey in software development is driven by curiosity and the
              desire to create meaningful solutions. I believe every challenge
              is an opportunity to learn and grow, and I approach each project
              with enthusiasm and dedication to excellence.
            </p>

            {/* Info Cards */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="card">
                <div className="flex items-center mb-4">
                  <GraduationCap className="text-primary-600 mr-3" size={24} />
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Education
                  </h4>
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    B.Tech in Computer Science Engineering
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Budge Budge Institute of Technology
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    GPA: 7.41/10.0
                  </p>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center mb-4">
                  <Calendar className="text-primary-600 mr-3" size={24} />
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Current Focus
                  </h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Specializing in Full Stack Development with React, Node.js,
                  and modern web technologies.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Model */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <SplineScene
              scene="https://prod.spline.design/YOUR_ABOUT_SCENE_URL/scene.splinecode" // Replace with your About scene URL
              style="interactive"
              className="hover:scale-105 transition-transform duration-500"
            />
            <div className="text-center mt-4 text-sm text-gray-500 dark:text-gray-400">
              Interactive 3D Model - Click & Drag to explore
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

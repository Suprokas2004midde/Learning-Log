import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code, Database, Globe } from "lucide-react";

const Projects = () => {
  // Placeholder projects - you can replace with your actual GitHub projects
  const projects = [
    {
      id: 1,
      title: "Project One",
      description:
        "A full-stack web application built with React and Node.js, featuring user authentication, real-time updates, and responsive design.",
      technologies: ["React", "Node.js", "MongoDB", "Express.js"],
      githubUrl: "#", // Replace with your GitHub URL
      liveUrl: "#", // Replace with live demo URL
      image: "https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=Project+1",
      category: "Full Stack",
    },
    {
      id: 2,
      title: "Project Two",
      description:
        "An innovative frontend application showcasing modern React patterns, state management, and API integration with beautiful UI/UX design.",
      technologies: ["React", "Tailwind CSS", "JavaScript", "API Integration"],
      githubUrl: "#", // Replace with your GitHub URL
      liveUrl: "#", // Replace with live demo URL
      image: "https://via.placeholder.com/600x400/10B981/FFFFFF?text=Project+2",
      category: "Frontend",
    },
    {
      id: 3,
      title: "Project Three",
      description:
        "A backend API service built with modern technologies, featuring authentication, data validation, and comprehensive documentation.",
      technologies: ["Node.js", "Express.js", "MySQL", "JWT"],
      githubUrl: "#", // Replace with your GitHub URL
      liveUrl: "#", // Replace with live demo URL
      image: "https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=Project+3",
      category: "Backend",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="projects"
      className="section-padding bg-white dark:bg-gray-800"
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
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills and
            passion for development
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={project.githubUrl}
                    className="p-3 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors"
                    aria-label="View GitHub Repository"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.liveUrl}
                    className="p-3 bg-primary-600 rounded-full text-white hover:bg-primary-700 transition-colors"
                    aria-label="View Live Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                  <div className="flex space-x-2">
                    {project.category === "Full Stack" && (
                      <Database size={16} className="text-gray-500" />
                    )}
                    {project.category === "Frontend" && (
                      <Globe size={16} className="text-gray-500" />
                    )}
                    {project.category === "Backend" && (
                      <Code size={16} className="text-gray-500" />
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-medium"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Want to see more of my work?
          </p>
          <a
            href="#" // Replace with your GitHub profile URL
            className="btn-primary"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

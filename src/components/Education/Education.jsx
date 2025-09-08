import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-5 sm:px-7 md:px-12 lg:px-20 font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are the details of my academic background.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 transform -translate-x-1/2 w-1 bg-white h-full"></div>

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex flex-col sm:flex-row items-center mb-20 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
            data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
          >
            {/* Timeline Circle */}
            <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-6 z-20">
              <div className="w-14 h-14 sm:w-20 sm:h-20 bg-gray-900 border-4 border-purple-500 rounded-full shadow-lg shadow-purple-500/50 flex items-center justify-center overflow-hidden transition-transform duration-300 hover:scale-110">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </div>

            {/* Content Card */}
            <div
              className={`w-full sm:max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20 bg-gray-900 backdrop-blur-md transition-transform duration-300 hover:scale-105 ${
                index % 2 === 0 ? "sm:ml-14" : "sm:mr-14"
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-12 sm:w-20 sm:h-16 bg-white rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <h4 className="text-gray-300 sm:text-sm">{edu.school}</h4>
                  <p className="text-gray-500 text-sm mt-1">{edu.date}</p>
                </div>
              </div>
              <p className="mt-4 text-gray-400 font-semibold">
                Grade: {edu.grade}
              </p>
              <p className="mt-2 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;

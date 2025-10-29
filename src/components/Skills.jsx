import React from 'react';

const Skills = () => {
  const skills = {
    frontend: [
      { name: 'React.js', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'Tailwind CSS', level: 70 }
    ],
    backend: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 70 }
    ],
    database: [
      { name: 'MongoDB', level: 70 }
    ],
    tools: [
      { name: 'Git/GitHub', level: 75 },
      { name: 'REST APIs', level: 75 },
      { name: 'Postman', level: 65 }
    ]
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Skills & Technologies</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Technologies I'm comfortable working with and currently expanding my expertise
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Frontend</h3>
            {skills.frontend.map(skill => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Backend</h3>
            {skills.backend.map(skill => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Database Skills */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Database</h3>
            {skills.database.map(skill => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Tools & APIs</h3>
            {skills.tools.map(skill => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{skill.name}</span>
                  <span className="text-gray-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-orange-500 h-2 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        
        <div className="mt-16 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">Currently Exploring</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-white px-4 py-2 rounded-full border border-gray-300 text-gray-700">
              System Design
            </span>
            <span className="bg-white px-4 py-2 rounded-full border border-gray-300 text-gray-700">
              Networking Concepts
            </span>
            <span className="bg-white px-4 py-2 rounded-full border border-gray-300 text-gray-700">
              Advanced Backend
            </span>
            <span className="bg-white px-4 py-2 rounded-full border border-gray-300 text-gray-700">
              Database Optimization
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
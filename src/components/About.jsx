
import React from 'react';
import { FaCode, FaDatabase, FaMobile, FaRocket } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">About Me</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Web Developer passionate about full-stack development and backend systems
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Hi, I'm Rusho - A Passionate Web Developer
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>
                I'm a web developer with hands-on experience building full-stack applications, 
                currently expanding my expertise in backend development and system architecture. 
                My journey includes developing a complete video hosting platform that gave me 
                practical experience with both client-side and server-side technologies.
              </p>
              <p>
                I'm particularly drawn to the technical challenges of backend systems and am 
                actively exploring system design concepts. While I'm early in my networking 
                journey, I'm enthusiastic about understanding how systems communicate and scale.
              </p>
              <p>
                I believe in continuous learning and enjoy tackling complex problems while 
                building a strong foundation in computer science principles.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1+</div>
                <div className="text-gray-600">Full-Stack Project</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-gray-600">Technologies Learned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-gray-600">Learning Focused</div>
              </div>
            </div>
          </div>

          {/*Services*/}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">My Focus Areas</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <FaCode className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg mb-2">Full-Stack Development</h4>
                  <p className="text-gray-600">
                    Building complete web applications with React frontends and Node.js backends, 
                    focusing on seamless integration.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <FaDatabase className="text-green-500 text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg mb-2">Backend Systems</h4>
                  <p className="text-gray-600">
                    Developing robust server-side logic, API design, and database architecture 
                    with Node.js and Express.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-purple-100 p-3 rounded-full mr-4">
                  <FaMobile className="text-purple-500 text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg mb-2">System Design Exploration</h4>
                  <p className="text-gray-600">
                    Learning and applying system design principles to create scalable and 
                    efficient application architectures.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-full mr-4">
                  <FaRocket className="text-orange-500 text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg mb-2">Continuous Learning</h4>
                  <p className="text-gray-600">
                    Constantly expanding my knowledge in backend development, networking, 
                    and computer science fundamentals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
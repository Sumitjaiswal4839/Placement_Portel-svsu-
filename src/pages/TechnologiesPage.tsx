import Footer from '../components/Footer';
import { TECHNOLOGIES } from '../utils/constants';

// We map over TECHNOLOGIES or hardcode the cards from the HTML
const cards = [
  { name: 'React', image: 'https://placehold.co/400x300/1f2937/d1d5db?text=Frontend+Code', desc: 'A JavaScript library for building user interfaces, known for its component-based architecture.' },
  { name: 'Angular', image: 'https://placehold.co/400x300/1f2937/d1d5db?text=Angular+UI', desc: 'A platform for building mobile and desktop web applications with TypeScript support.' },
  { name: 'Vue.js', image: 'https://placehold.co/400x300/1f2937/d1d5db?text=Vue.js+Design', desc: 'A progressive JavaScript framework for building interactive UIs.' },
  { name: 'Express.js', image: 'https://placehold.co/400x300/1f2937/d1d5db?text=Backend+API', desc: 'Fast, unopinionated web framework for Node.js, ideal for APIs.' },
  { name: 'Spring Boot', image: 'https://placehold.co/400x300/1f2937/d1d5db?text=Spring+Boot+App', desc: 'Java-based framework for creating production-grade applications with minimal configuration.' },
  { name: 'Django', image: 'https://placehold.co/400x300/1f2937/d1d5db?text=Python+Coding', desc: 'High-level Python framework encouraging rapid development and clean design.' }
];

export default function TechnologiesPage() {
  return (
    <>
      <main className="container mx-auto p-4 md:p-8 animate-fade-up">
        <section id="technologies" className="min-h-screen pt-20">
          <div className="technology-section bg-gray-800 bg-opacity-70 rounded-lg p-6 shadow-md mb-10">
            <h2 className="text-center text-teal-400 text-3xl font-bold mb-6">Programming Technologies</h2>
            <p className="text-center text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Frontend and backend technologies are evolving rapidly. In 2025, popular frameworks include React, Angular, and Vue.js, emphasizing AI-powered tools and Progressive Web Apps (PWAs).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((tech, index) => (
                <div key={index} className="tech-card bg-gray-700 bg-opacity-70 p-4 rounded-lg shadow-sm text-center transform transition-transform duration-300 hover:-translate-y-2">
                  <img
                    src={tech.image}
                    alt={`${tech.name} UI/Design`}
                    className="w-full h-40 object-cover rounded-md mb-4"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/1f2937/d1d5db?text=Image+Error'; }}
                  />
                  <h3 className="text-xl font-bold text-white mb-2">{tech.name}</h3>
                  <p className="text-sm text-gray-400">{tech.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-semibold text-white mt-12 mb-6 border-b-2 border-teal-400 inline-block pb-1">Attractive Tasks & Resources</h3>
            <ul className="space-y-4 font-inter text-gray-300">
              <li className="bg-gray-700 bg-opacity-50 p-3 rounded-md border-l-4 border-teal-500">
                Build a responsive portfolio website using React and CSS Grid.
              </li>
              <li className="bg-gray-700 bg-opacity-50 p-3 rounded-md border-l-4 border-teal-500">
                Explore PWAs: Create an offline-capable app with Vue.js.
              </li>
              <li className="bg-gray-700 bg-opacity-50 p-3 rounded-md border-l-4 border-teal-500">
                Learn AI integration: Use tools like Tabnine for code completion in Angular projects.
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import { Calendar } from 'lucide-react';

export default function Timeline({ timeline }) {
  const typeColors = {
    incident: 'bg-red-500 border-red-500',
    investigation: 'bg-blue-500 border-blue-500',
    discovery: 'bg-green-500 border-green-500',
    breakthrough: 'bg-purple-500 border-purple-500',
    coordination: 'bg-yellow-500 border-yellow-500'
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">
          Investigation Timeline
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-500"></div>
            
            {timeline.map((item, index) => (
              <div
                key={index}
                className="relative flex items-center mb-8 group"
              >
                {/* Glowing dot */}
                <div className={`w-4 h-4 rounded-full ${typeColors[item.type]} relative z-10 shadow-lg`}>
                  <div className={`absolute inset-0 rounded-full ${typeColors[item.type]} animate-pulse opacity-75`}></div>
                </div>
                
                {/* Content */}
                <div className="ml-8 glass-card p-6 flex-1 group-hover:scale-105 transition-all duration-300">
                  <div className="flex items-center mb-2">
                    <Calendar className="mr-2 w-4 h-4 text-cyan-400" />
                    <span className="text-cyan-300 font-medium">{item.date}</span>
                    <span className={`ml-4 px-2 py-1 rounded text-xs font-medium capitalize ${
                      item.type === 'incident' ? 'bg-red-500/20 text-red-400' :
                      item.type === 'investigation' ? 'bg-blue-500/20 text-blue-400' :
                      item.type === 'discovery' ? 'bg-green-500/20 text-green-400' :
                      item.type === 'breakthrough' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  <p className="text-gray-300">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
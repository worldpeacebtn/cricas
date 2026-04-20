import { Calendar, MapPin, AlertCircle } from 'lucide-react';

export default function IncidentsGrid({ incidents, onEvidenceClick }) {
  const severityColors = {
    Critical: 'border-red-500/50 bg-red-500/5',
    High: 'border-orange-500/50 bg-orange-500/5',
    Medium: 'border-yellow-500/50 bg-yellow-500/5',
    Low: 'border-green-500/50 bg-green-500/5'
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">
          Important Incidents
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {incidents.map((incident) => (
            <div
              key={incident.id}
              className={`glass-card p-6 ${severityColors[incident.severity]} hover:scale-105 transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-cyan-300">
                  {incident.title}
                </h3>
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  incident.severity === 'Critical' ? 'bg-red-500/20 text-red-400' :
                  incident.severity === 'High' ? 'bg-orange-500/20 text-orange-400' :
                  incident.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  {incident.severity}
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-400">
                  <Calendar className="mr-2 w-4 h-4" />
                  {incident.date}
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <MapPin className="mr-2 w-4 h-4" />
                  {incident.location}
                </div>
              </div>
              
              <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                {incident.description}
              </p>
              
              {incident.evidence && incident.evidence.length > 0 && (
                <div>
                  <h4 className="text-cyan-400 font-medium mb-3 flex items-center">
                    <AlertCircle className="mr-2 w-4 h-4" />
                    Evidence ({incident.evidence.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {incident.evidence.map((evidence, index) => (
                      <button
                        key={index}
                        onClick={() => onEvidenceClick(evidence, incident.title)}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-md text-xs hover:bg-purple-500/30 transition-colors border border-purple-500/30"
                      >
                        {evidence}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
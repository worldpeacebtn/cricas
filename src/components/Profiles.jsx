import { useState } from 'react';
import { Users, UserX, Eye, Shield, AlertTriangle, Building } from 'lucide-react';

const tabs = [
  { id: 'offenders', label: 'Offenders', icon: UserX },
  { id: 'victims', label: 'Victims', icon: Shield },
  { id: 'witnesses', label: 'Witnesses', icon: Eye }
];

export default function Profiles({ profiles }) {
  const [activeTab, setActiveTab] = useState('offenders');

  const renderOffenders = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {profiles.offenders.map((offender) => (
        <div key={offender.id} className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-cyan-300">{offender.name}</h3>
              {offender.alias && (
                <p className="text-purple-400 italic">"{offender.alias}"</p>
              )}
            </div>
            <div className={`px-3 py-1 rounded-md text-xs font-medium ${
              offender.status === 'Wanted' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
              offender.status === 'Arrested' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
              'bg-green-500/20 text-green-400 border border-green-500/30'
            }`}>
              {offender.status}
            </div>
          </div>
          
          <p className="text-gray-300 text-sm mb-4">{offender.description}</p>
          
          <div className="space-y-2">
            <div className="flex items-center text-sm">
              <AlertTriangle className="mr-2 w-4 h-4 text-red-400" />
              <span className="text-gray-400">Charges:</span>
            </div>
            <div className="flex flex-wrap gap-2 ml-6">
              {offender.charges.map((charge, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-red-500/10 text-red-300 rounded text-xs border border-red-500/30"
                >
                  {charge}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-700">
            <div className="flex items-center text-sm text-gray-400">
              <span>Last Known Location: </span>
              <span className="ml-2 text-cyan-300">{offender.lastKnownLocation}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderVictims = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {profiles.victims.map((victim) => (
        <div key={victim.id} className="glass-card p-6">
          <div className="flex items-start mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-cyan-300">{victim.name}</h3>
              <div className="flex items-center mt-1">
                {victim.type === 'Corporation' ? (
                  <Building className="mr-2 w-4 h-4 text-blue-400" />
                ) : (
                  <Users className="mr-2 w-4 h-4 text-green-400" />
                )}
                <span className="text-gray-400 text-sm">{victim.type}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <span className="text-gray-400 text-sm">Impact:</span>
              <p className="text-gray-300 mt-1">{victim.impact}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Financial Losses:</span>
              <p className="text-red-400 font-semibold mt-1">{victim.losses}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderWitnesses = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {profiles.witnesses.map((witness) => (
        <div key={witness.id} className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-cyan-300">{witness.name}</h3>
              <p className="text-purple-400">{witness.role}</p>
            </div>
            <div className={`px-3 py-1 rounded-md text-xs font-medium ${
              witness.reliability === 'High' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
              witness.reliability === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
              'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {witness.reliability} Reliability
            </div>
          </div>
          
          <div>
            <span className="text-gray-400 text-sm">Statement:</span>
            <p className="text-gray-300 mt-2 leading-relaxed">{witness.statement}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'offenders': return renderOffenders();
      case 'victims': return renderVictims();
      case 'witnesses': return renderWitnesses();
      default: return renderOffenders();
    }
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">
          Case Profiles
        </h2>
        
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-card p-1 flex rounded-lg">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-3 rounded-md transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                      : 'text-gray-400 hover:text-cyan-300'
                  }`}
                >
                  <Icon className="mr-2 w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </section>
  );
}
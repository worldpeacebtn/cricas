import { useState } from 'react';
import { Scale, ChevronDown, ChevronUp } from 'lucide-react';

export default function LawsSidebar({ laws }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`fixed right-4 top-24 bottom-4 z-40 transition-all duration-300 ${
      isCollapsed ? 'w-12' : 'w-80'
    } lg:w-80`}>
      <div className="glass-card p-4 h-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          {!isCollapsed && (
            <h3 className="text-lg font-semibold text-cyan-400 flex items-center">
              <Scale className="mr-2 w-5 h-5" />
              Applicable Laws
            </h3>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="lg:hidden text-cyan-400 hover:text-cyan-300 transition-colors p-1"
            aria-label="Toggle laws sidebar"
          >
            {isCollapsed ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>

        {/* Content */}
        {!isCollapsed && (
          <div className="flex-1 overflow-y-auto space-y-4">
            {laws.map((law, index) => (
              <div key={index} className="border border-purple-500/30 rounded-lg p-4 bg-purple-500/5">
                <h4 className="font-semibold text-purple-300 mb-2">{law.title}</h4>
                <p className="text-xs text-cyan-400 font-mono mb-2">{law.code}</p>
                <p className="text-sm text-gray-300 mb-3 leading-relaxed">{law.description}</p>
                <div className="border-t border-purple-500/20 pt-2">
                  <span className="text-xs text-red-400 font-medium">Penalty: {law.penalty}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Collapsed state icon */}
        {isCollapsed && (
          <div className="flex-1 flex items-center justify-center">
            <Scale className="w-6 h-6 text-cyan-400" />
          </div>
        )}
      </div>
    </aside>
  );
}
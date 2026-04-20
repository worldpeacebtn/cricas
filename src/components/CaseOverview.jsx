import { Calendar, User, AlertTriangle, FileText } from 'lucide-react';

export default function CaseOverview({ overview }) {
  const statusColor = {
    'Under Investigation': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
    'Closed': 'text-green-400 bg-green-400/10 border-green-400/30',
    'Cold Case': 'text-blue-400 bg-blue-400/10 border-blue-400/30'
  };

  return (
    <section id="case" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            {overview.title}
          </h1>
          <p className="text-xl text-cyan-300 max-w-3xl mx-auto leading-relaxed">
            {overview.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center">
              <FileText className="mr-3" />
              Case X42 & X43 Sub-Cases
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Case Number:</span>
                <span className="text-cyan-300 font-mono">{overview.caseNumber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Date Opened:</span>
                <span className="text-cyan-300 flex items-center">
                  <Calendar className="mr-2 w-4 h-4" />
                  {overview.dateOpened}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Lead Investigator:</span>
                <span className="text-cyan-300 flex items-center">
                  <User className="mr-2 w-4 h-4" />
                  {overview.leadInvestigator}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Classification:</span>
                <span className="text-red-400 flex items-center">
                  <AlertTriangle className="mr-2 w-4 h-4" />
                  {overview.classification}
                </span>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-6">Status</h2>
            <div className="flex items-center justify-center">
              <div className={`px-6 py-3 rounded-lg border ${statusColor[overview.status] || statusColor['Under Investigation']}`}>
                <span className="font-semibold text-lg">{overview.status}</span>
              </div>
            </div>
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Investigation Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
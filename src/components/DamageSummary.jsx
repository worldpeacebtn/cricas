import { DollarSign, Users, Building, Globe } from 'lucide-react';

export default function DamageSummary({ damage }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">
          Damage Assessment
        </h2>
        
        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="glass-card p-6 text-center">
            <DollarSign className="w-8 h-8 text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">Direct Losses</h3>
            <p className="text-2xl font-bold text-red-400">{formatCurrency(damage.financial.direct)}</p>
          </div>
          
          <div className="glass-card p-6 text-center">
            <DollarSign className="w-8 h-8 text-orange-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">Indirect Losses</h3>
            <p className="text-2xl font-bold text-orange-400">{formatCurrency(damage.financial.indirect)}</p>
          </div>
          
          <div className="glass-card p-6 text-center border-2 border-red-500/30">
            <DollarSign className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">Total Damage</h3>
            <p className="text-3xl font-bold text-cyan-400">{formatCurrency(damage.financial.total)}</p>
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="glass-card p-6 text-center">
            <Users className="w-8 h-8 text-purple-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">Individuals Affected</h3>
            <p className="text-2xl font-bold text-purple-400">{formatNumber(damage.affected.individuals)}</p>
          </div>
          
          <div className="glass-card p-6 text-center">
            <Building className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">Companies Affected</h3>
            <p className="text-2xl font-bold text-blue-400">{formatNumber(damage.affected.companies)}</p>
          </div>
          
          <div className="glass-card p-6 text-center">
            <Globe className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">Jurisdictions</h3>
            <p className="text-2xl font-bold text-green-400">{formatNumber(damage.affected.jurisdictions)}</p>
          </div>
        </div>

        {/* Damage Categories */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-cyan-400 mb-8 text-center">Damage Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {damage.categories.map((category, index) => (
              <div key={index} className="glass-card p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-semibold text-cyan-300">{category.type}</h4>
                  <span className="text-2xl font-bold text-red-400">{formatCurrency(category.amount)}</span>
                </div>
                <p className="text-gray-300 leading-relaxed">{category.description}</p>
                
                {/* Progress bar for relative amount */}
                <div className="mt-4">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${(category.amount / damage.financial.total * 100).toFixed(1)}%` 
                      }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-400 mt-1">
                    {(category.amount / damage.financial.total * 100).toFixed(1)}% of total damage
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
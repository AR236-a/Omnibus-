import React, { useState } from 'react';
import { INDIA_STATES_AND_UTS } from '../data/indiaBusDirectory';
import { Compass, MapPin, Phone, Building2, Search, ArrowRight, X, Sparkles, Check } from 'lucide-react';

interface IndiaDirectoryModalProps {
  onClose: () => void;
  onSelectStand: (city: string, standName: string) => void;
}

export const IndiaDirectoryModal: React.FC<IndiaDirectoryModalProps> = ({
  onClose,
  onSelectStand,
}) => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'STATES' | 'UTS'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStateCode, setSelectedStateCode] = useState<string>('DL');

  const filteredRegions = INDIA_STATES_AND_UTS.filter((region) => {
    if (activeTab === 'STATES' && region.type !== 'STATE') return false;
    if (activeTab === 'UTS' && region.type !== 'UT') return false;

    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      region.state.toLowerCase().includes(q) ||
      region.capital.toLowerCase().includes(q) ||
      region.rtcName.toLowerCase().includes(q) ||
      region.majorBusStands.some(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.city.toLowerCase().includes(q) ||
          b.connectingStates.some((cs) => cs.toLowerCase().includes(q))
      )
    );
  });

  const activeRegion = INDIA_STATES_AND_UTS.find((r) => r.code === selectedStateCode) || filteredRegions[0] || INDIA_STATES_AND_UTS[0];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Pan-India Bus Stand & Route Directory
                </h3>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono border border-emerald-500/20">
                  All 28 States & 8 UTs
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Explore central bus stands, platform enquiry desks, state transport corporations & highway corridors
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-4 bg-slate-950/50 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('ALL')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'ALL' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Regions (36)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('STATES')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'STATES' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              28 States
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('UTS')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'UTS' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              8 Union Territories
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by State, City, Stand..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

        </div>

        {/* Master-Detail Explorer */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          
          {/* Left: Region List */}
          <div className="md:col-span-4 border-r border-slate-800 overflow-y-auto max-h-[60vh] divide-y divide-slate-800/60 bg-slate-950/40">
            {filteredRegions.map((region) => (
              <button
                key={region.code}
                type="button"
                onClick={() => setSelectedStateCode(region.code)}
                className={`w-full text-left p-3.5 transition-all flex items-center justify-between group ${
                  activeRegion.code === region.code
                    ? 'bg-amber-500/10 border-l-4 border-amber-500 text-white'
                    : 'hover:bg-slate-900/60 text-slate-400'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-amber-400 flex items-center gap-1.5">
                    {region.state}
                    <span className="text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400">
                      {region.type === 'UT' ? 'UT' : 'State'}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {region.rtcName} • {region.majorBusStands.length} Major Terminals
                  </div>
                </div>

                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400" />
              </button>
            ))}
          </div>

          {/* Right: Region Details & Bus Stands */}
          <div className="md:col-span-8 p-4 sm:p-6 overflow-y-auto max-h-[60vh] space-y-5 bg-slate-900/50">
            {activeRegion && (
              <>
                {/* State Overview Header */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                        {activeRegion.type === 'UT' ? 'Union Territory of India' : 'Indian State'}
                      </span>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {activeRegion.state}
                      </h3>
                    </div>

                    <span className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold font-mono">
                      {activeRegion.rtcName}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300">
                    <strong>State Transport Undertaking:</strong> {activeRegion.rtcFullName}
                  </div>
                  <div className="text-xs text-slate-400">
                    <strong>Administrative Capital:</strong> {activeRegion.capital}
                  </div>
                </div>

                {/* Major Bus Stands List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-amber-400" />
                    Major Bus Terminals & ISBTs in {activeRegion.state}
                  </h4>

                  {activeRegion.majorBusStands.map((stand) => (
                    <div
                      key={stand.code}
                      className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 hover:border-slate-700 transition-all"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-2">
                            {stand.name}
                            <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.2 rounded border border-slate-800">
                              {stand.code}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            City: <strong className="text-slate-200">{stand.city}</strong> • Platforms: <strong className="text-amber-400 font-mono">{stand.platforms} Bays</strong>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectStand(stand.city, stand.name)}
                          className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs rounded-xl shadow transition-all flex items-center gap-1 shrink-0"
                        >
                          Book Buses From Here
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Amenities & Helplines */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-slate-800/80">
                        <div className="flex flex-wrap gap-1">
                          {stand.amenities.map((a, i) => (
                            <span
                              key={i}
                              className="text-[10px] text-slate-300 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800"
                            >
                              {a}
                            </span>
                          ))}
                        </div>

                        <div className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
                          <Phone className="w-3 h-3" />
                          Enquiry: {stand.enquiryPhone}
                        </div>
                      </div>

                      {/* Connecting states */}
                      <div className="text-[11px] text-slate-400">
                        <strong>Connecting Interstate Corridors:</strong>{' '}
                        <span className="text-slate-300">{stand.connectingStates.join(', ')}</span>
                      </div>

                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-slate-950 border-t border-slate-800 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all"
          >
            Close Directory
          </button>
        </div>

      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  ALL_INDIA_BUS_STANDS,
  INDIA_STATES_AND_UTS,
} from '../data/indiaBusDirectory';
import { cleanCityName } from '../data/cityCoordinates';
import { MapPin, Phone, Building2, Search, ArrowRight, X, List } from 'lucide-react';
import { TerminalLocatorMap } from './maps/TerminalLocatorMap';

interface IndiaDirectoryModalProps {
  onClose: () => void;
  onSelectStand: (city: string, standName: string) => void;
}

export const IndiaDirectoryModal: React.FC<IndiaDirectoryModalProps> = ({
  onClose,
  onSelectStand,
}) => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'STATES' | 'UTS'>('ALL');
  const [viewMode, setViewMode] = useState<'DIRECTORY' | 'MAP'>('DIRECTORY');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStateCode, setSelectedStateCode] = useState<string>('JH');

  const trimmedQuery = searchTerm.trim().toLowerCase();

  const filteredRegions = useMemo(() => {
    return INDIA_STATES_AND_UTS.filter((region) => {
      if (activeTab === 'STATES' && region.type !== 'STATE') return false;
      if (activeTab === 'UTS' && region.type !== 'UT') return false;
      if (!trimmedQuery) return true;
      return (
        region.state.toLowerCase().includes(trimmedQuery) ||
        region.capital.toLowerCase().includes(trimmedQuery) ||
        region.code.toLowerCase().includes(trimmedQuery) ||
        region.rtcName.toLowerCase().includes(trimmedQuery) ||
        region.majorBusStands.some(
          (b) =>
            b.name.toLowerCase().includes(trimmedQuery) ||
            b.city.toLowerCase().includes(trimmedQuery) ||
            b.code.toLowerCase().includes(trimmedQuery) ||
            b.connectingStates.some((cs) => cs.toLowerCase().includes(trimmedQuery))
        )
      );
    });
  }, [activeTab, trimmedQuery]);

  // Keep activeRegion synchronized inside filteredRegions so right panel never goes stale
  const activeRegion = useMemo(() => {
    if (filteredRegions.length === 0) return null;
    return (
      filteredRegions.find((r) => r.code === selectedStateCode) ||
      filteredRegions[0]
    );
  }, [filteredRegions, selectedStateCode]);

  const visibleStands = useMemo(() => {
    if (!activeRegion) return [];
    if (!trimmedQuery) return activeRegion.majorBusStands;
    // If query matches state/capital/RTC directly, show all stands in that region
    const regionDirectMatch =
      activeRegion.state.toLowerCase().includes(trimmedQuery) ||
      activeRegion.capital.toLowerCase().includes(trimmedQuery) ||
      activeRegion.rtcName.toLowerCase().includes(trimmedQuery) ||
      activeRegion.code.toLowerCase() === trimmedQuery;
    if (regionDirectMatch) return activeRegion.majorBusStands;
    const matchedStands = activeRegion.majorBusStands.filter(
      (b) =>
        b.name.toLowerCase().includes(trimmedQuery) ||
        b.city.toLowerCase().includes(trimmedQuery) ||
        b.code.toLowerCase().includes(trimmedQuery) ||
        b.connectingStates.some((cs) => cs.toLowerCase().includes(trimmedQuery))
    );
    return matchedStands.length > 0 ? matchedStands : activeRegion.majorBusStands;
  }, [activeRegion, trimmedQuery]);

  const cleanActiveCapital = activeRegion ? cleanCityName(activeRegion.capital) : '';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white">
              Bus Terminal Locator &amp; Pan-India Directory
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
              28 States · 8 Union Territories · {ALL_INDIA_BUS_STANDS.length} City &amp; Town Depots
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center shrink-0"
            aria-label="Close directory"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 bg-slate-950/50 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('DIRECTORY')}
                className={`px-3 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  viewMode === 'DIRECTORY' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                Directory
              </button>
              <button
                type="button"
                onClick={() => setViewMode('MAP')}
                className={`px-3 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  viewMode === 'MAP' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                Google Map Search
              </button>
            </div>

            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              {(['ALL', 'STATES', 'UTS'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    activeTab === tab ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab === 'ALL' ? 'All (36)' : tab === 'STATES' ? 'States (28)' : 'UTs (8)'}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Jharkhand, Bokaro, stand, RTC..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-8 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto max-h-[30vh] md:max-h-[60vh] divide-y divide-slate-800/70 bg-slate-950/40">
            {filteredRegions.length > 0 ? (
              filteredRegions.map((region) => (
                <button
                  key={region.code}
                  type="button"
                  onClick={() => setSelectedStateCode(region.code)}
                  className={`w-full text-left p-3.5 transition-colors flex items-center justify-between ${
                    activeRegion?.code === region.code
                      ? 'bg-slate-800/80 text-white'
                      : 'hover:bg-slate-900/70 text-slate-400'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">
                      {region.state}
                      <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                        · {region.type === 'UT' ? 'UT' : 'State'}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 truncate tabular-nums">
                      {region.rtcName} · {region.majorBusStands.length} depots
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </button>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-slate-400">
                No state or union territory matched &ldquo;{searchTerm}&rdquo;.
              </div>
            )}
          </div>

          <div className="md:col-span-8 p-4 sm:p-6 overflow-y-auto max-h-[60vh] space-y-5">
            {!activeRegion && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-white">No matching terminals found</p>
                <p className="text-xs text-slate-400">
                  Clear your search filter or switch between States and Union Territories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveTab('ALL');
                  }}
                  className="mt-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white font-medium"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {activeRegion && viewMode === 'MAP' && (
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Live Terminal Search — {cleanActiveCapital} ({activeRegion.state})
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Powered by Google Places API (New). Click a marker to select it as your departure stand.
                  </p>
                </div>
                <TerminalLocatorMap
                  city={cleanActiveCapital}
                  onSelectTerminal={(name) => onSelectStand(cleanActiveCapital, name)}
                />
              </div>
            )}

            {activeRegion && viewMode === 'DIRECTORY' && (
              <>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{activeRegion.state}</h3>
                    <span className="text-xs font-mono text-amber-400">{activeRegion.rtcName}</span>
                  </div>
                  <div className="text-xs text-slate-300">
                    {activeRegion.rtcFullName} · Capital: {activeRegion.capital}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-amber-400" />
                      City &amp; Town Bus Terminals
                    </h4>
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      Showing {visibleStands.length} of {activeRegion.majorBusStands.length}
                    </span>
                  </div>

                  {visibleStands.map((stand) => (
                    <div
                      key={`${activeRegion.code}-${stand.code}`}
                      className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {stand.name}{' '}
                            <span className="text-xs font-mono text-slate-500 font-normal">
                              {stand.code}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 tabular-nums">
                            {stand.city} · {stand.platforms} platform bays
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectStand(cleanCityName(stand.city), stand.name)}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center gap-1 shrink-0 whitespace-nowrap"
                        >
                          Select Stand
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-slate-800/80 text-slate-400">
                        <span className="truncate">{stand.amenities.join(' · ')}</span>
                        <span className="text-emerald-400 flex items-center gap-1 font-mono tabular-nums shrink-0">
                          <Phone className="w-3 h-3" />
                          {stand.enquiryPhone}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

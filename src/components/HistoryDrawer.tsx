import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Trash2, 
  ArrowRight, 
  Database, 
  Download, 
  Tag, 
  Calendar, 
  Volume2, 
  X,
  ArrowLeft
} from 'lucide-react';
import { ScanResult } from '../types';
import { ttsService } from '../services/ttsService';

interface HistoryDrawerProps {
  sessions: ScanResult[];
  onSelectSession: (session: ScanResult) => void;
  onDeleteSession: (id: string) => void;
  onClose: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  sessions,
  onSelectSession,
  onDeleteSession,
  onClose,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Medicine', 'Hardware', 'Code', 'Document', 'Translation'];

  const filteredSessions = sessions.filter(session => {
    const matchesCategory = selectedCategory === 'ALL' || session.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
      session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const exportJsonDump = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sessions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `looklens_sqlite_dump_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col bg-[#0c0c0c] select-none p-3 sm:p-4 overflow-hidden">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-sm sm:text-base font-black text-white tracking-tight flex items-center gap-1.5">
              <span>SQLite Local History</span>
              <span className="text-[10px] font-mono-tech font-normal text-[#24ffcd] bg-[#24ffcd]/10 px-1.5 py-0.2 rounded-full border border-[#24ffcd]/30">
                {sessions.length}
              </span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={exportJsonDump}
            className="px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono-tech bg-white/5 hover:bg-white/10 border border-white/15 text-[#24ffcd] flex items-center gap-1 transition-colors cursor-pointer"
            title="Export JSON Dump"
          >
            <Download className="w-3 h-3" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Search & Category Filter Pills */}
      <div className="py-2.5 space-y-2 shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#929090]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search past scans..."
            className="w-full pl-9 pr-3 py-1.5 sm:py-2 rounded-xl bg-[#181818] border border-white/10 focus:border-[#24ffcd] text-xs text-white placeholder:text-[#929090] outline-none font-mono-tech"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-[11px] font-mono-tech whitespace-nowrap transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#24ffcd]/20 border-[#24ffcd] text-[#24ffcd] font-bold'
                  : 'bg-white/[0.03] border-white/10 text-[#c8c6c5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions List */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5 pb-2">
        {filteredSessions.length === 0 ? (
          <div className="h-44 flex flex-col items-center justify-center text-center text-[#929090]">
            <History className="w-7 h-7 mb-2 opacity-30" />
            <p className="text-xs">No saved scans found.</p>
          </div>
        ) : (
          filteredSessions.map((session) => (
            <div
              key={session.id}
              onClick={() => onSelectSession(session)}
              className="group p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#24ffcd]/40 transition-all cursor-pointer flex items-center justify-between gap-3"
            >
              {/* Thumbnail */}
              <div className="w-13 h-13 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10 relative">
                <img
                  src={session.imageUrl}
                  alt={session.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Information Body */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-mono-tech font-bold uppercase tracking-wider bg-[#ff5352]/20 border border-[#ff5352]/50 text-[#ffb3ae]">
                    {session.category}
                  </span>
                  <span className="text-[9px] font-mono-tech text-[#24ffcd]">
                    {session.technicalDetails?.latencyMs || 240}ms
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white truncate group-hover:text-[#24ffcd] transition-colors">
                  {session.title}
                </h4>
                <p className="text-[11px] text-[#c8c6c5] truncate">
                  {session.summary}
                </p>
                <div className="text-[9px] font-mono-tech text-[#929090] mt-0.5 flex items-center gap-1">
                  <Calendar className="w-2.5 h-2.5" />
                  <span>{new Date(session.timestamp).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    ttsService.speak(session.summary);
                  }}
                  title="Read aloud"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#24ffcd]"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.id);
                  }}
                  title="Delete"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-[#ff5352]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="p-1.5 rounded-lg bg-white/5 text-white group-hover:bg-[#24ffcd] group-hover:text-[#00382b]">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

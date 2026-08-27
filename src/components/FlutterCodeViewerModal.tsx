import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  FileCode, 
  Download, 
  FolderTree, 
  X,
  ExternalLink,
  Smartphone
} from 'lucide-react';
import { FLUTTER_CODEBASE } from '../data/flutterCodebase';
import { FlutterCodeFile } from '../types';

interface FlutterCodeViewerModalProps {
  onClose: () => void;
  onLaunchLiveApp: () => void;
}

export const FlutterCodeViewerModal: React.FC<FlutterCodeViewerModalProps> = ({
  onClose,
  onLaunchLiveApp,
}) => {
  const [selectedFile, setSelectedFile] = useState<FlutterCodeFile>(FLUTTER_CODEBASE[0]);
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const blob = new Blob([selectedFile.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = selectedFile.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-5xl h-[85vh] bg-[#0c0c0c] border border-white/20 rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] flex flex-col">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-[#141414] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ff5352]/10 border border-[#ff5352]/30 flex items-center justify-center text-[#ff5352]">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  LookLens Flutter Codebase
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech text-[#ffb3ae] bg-[#ff5352]/20 border border-[#ff5352]/40">
                  RIVERPOD • SQLITE • ONNX
                </span>
              </div>
              <p className="text-xs text-[#c8c6c5] mt-0.5">
                Ready-to-run Dart files with Riverpod, Camera, TTS, SQLite & ONNX QNN injection hooks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onLaunchLiveApp}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech font-bold text-[#00382b] bg-[#24ffcd] hover:bg-[#00e0b3] transition-all shadow-[0_0_12px_rgba(36,255,205,0.3)]"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Test Live Simulator</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Code Workspace Grid */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* File Explorer Sidebar */}
          <div className="w-full md:w-64 bg-[#111111] border-b md:border-b-0 md:border-r border-white/10 p-3 overflow-y-auto">
            <div className="flex items-center gap-2 px-2 py-1 text-[11px] font-mono-tech uppercase text-[#929090] font-bold tracking-wider mb-2">
              <FolderTree className="w-3.5 h-3.5 text-[#24ffcd]" />
              <span>Project Structure</span>
            </div>

            <div className="space-y-1">
              {FLUTTER_CODEBASE.map((file) => {
                const isSelected = selectedFile.filename === file.filename;
                return (
                  <button
                    key={file.filename}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono-tech flex items-center gap-2.5 transition-all ${
                      isSelected
                        ? 'bg-[#24ffcd]/15 border border-[#24ffcd]/40 text-[#24ffcd] font-bold'
                        : 'text-[#c8c6c5] hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    <FileCode className={`w-4 h-4 ${isSelected ? 'text-[#24ffcd]' : 'text-[#929090]'}`} />
                    <div className="truncate">
                      <div className="truncate">{file.filename}</div>
                      <div className="text-[9px] text-[#929090] truncate">{file.path}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Code Viewer Panel */}
          <div className="flex-1 flex flex-col bg-[#080808] overflow-hidden">
            {/* File Path & Action Bar */}
            <div className="p-3 bg-[#131313] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono-tech text-xs text-[#24ffcd] font-bold">
                  {selectedFile.path}
                </span>
                <span className="text-[10px] font-mono-tech text-[#929090] hidden sm:inline">
                  ({selectedFile.language.toUpperCase()})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-white/5 hover:bg-white/10 border border-white/20 text-white flex items-center gap-1.5 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#24ffcd]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy File'}</span>
                </button>
                <button
                  onClick={handleDownloadFile}
                  className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-white/5 hover:bg-white/10 border border-white/20 text-white flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-[#24ffcd]" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Description Banner */}
            <div className="px-4 py-2 bg-[#181818]/60 border-b border-white/5 text-xs text-[#c8c6c5]">
              <span className="font-mono-tech text-[#ffb3ae] mr-1.5">[INFO]:</span>
              {selectedFile.description}
            </div>

            {/* Code Content with Syntax Highlighting Look */}
            <div className="flex-1 overflow-auto p-4 font-mono-tech text-xs leading-relaxed text-[#e5e2e1] bg-[#070707] select-text">
              <pre className="whitespace-pre">{selectedFile.code}</pre>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#121212] border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech text-[#929090]">
          <span>Includes Riverpod State Management + SQLite Local Storage + Mocked Inference singleton</span>
          <span className="text-[#24ffcd]">100% Offline Architecture</span>
        </div>

      </div>
    </div>
  );
};

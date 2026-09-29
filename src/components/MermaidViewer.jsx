import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { Copy, Check, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  themeVariables: {
    darkMode: true,
    background: '#0f172a',
    primaryColor: '#8b5cf6',
    primaryTextColor: '#f8fafc',
    primaryBorderColor: '#a78bfa',
    lineColor: '#38bdf8',
    secondaryColor: '#06b6d4',
    tertiaryColor: '#1e293b'
  },
  securityLevel: 'loose'
});

export default function MermaidViewer({ chartCode, title = 'Mermaid Akış Şeması' }) {
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState('');
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const renderChart = async () => {
      if (!chartCode || !chartCode.trim()) return;
      try {
        setError(null);
        const id = 'mermaid-' + Math.random().toString(36).substring(2, 9);
        const { svg } = await mermaid.render(id, chartCode.trim());
        if (isMounted) {
          setSvgContent(svg);
        }
      } catch (err) {
        console.error('Mermaid render error:', err);
        if (isMounted) {
          setError('Şema çizilirken bir sözdizimi uyarısı oluştu.');
        }
      }
    };

    renderChart();
    return () => {
      isMounted = false;
    };
  }, [chartCode]);

  const handleCopy = () => {
    navigator.clipboard.writeText(chartCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-2xl backdrop-blur-md transition-all">
      {/* Header Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">{title}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setZoom(z => Math.max(0.6, z - 0.15))}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Uzaklaş"
          >
            <ZoomOut size={14} />
          </button>
          <span className="text-xs font-mono text-slate-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom(z => Math.min(2.0, z + 0.15))}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Yakınlaş"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Sıfırla"
          >
            <RefreshCw size={14} />
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-800/50 text-cyan-300 text-xs font-medium transition"
          >
            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copied ? 'Kopyalandı' : 'Kodu Kopyala'}</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="p-6 overflow-auto max-h-[500px] flex items-center justify-center bg-slate-950/40 min-h-[220px]">
        {error ? (
          <div className="text-amber-400/90 text-sm text-center p-4 bg-amber-950/20 border border-amber-900/40 rounded-lg">
            <p>{error}</p>
            <pre className="mt-2 text-xs text-left bg-slate-950 p-2 rounded text-slate-400 font-mono overflow-x-auto">
              {chartCode}
            </pre>
          </div>
        ) : svgContent ? (
          <div
            ref={containerRef}
            className="transition-transform duration-150 origin-center flex justify-center"
            style={{ transform: `scale(${zoom})` }}
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="flex items-center space-x-2 text-slate-500 text-sm">
            <RefreshCw className="animate-spin" size={16} />
            <span>Şema oluşturuluyor...</span>
          </div>
        )}
      </div>
    </div>
  );
}

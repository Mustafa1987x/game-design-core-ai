import React, { useState, useRef, useEffect } from 'react';
import {
  Printer, Save, Check, RefreshCw, FileText, Download,
  Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter,
  AlignRight, AlignJustify, List, ListOrdered, CheckSquare,
  Highlighter, Palette, ChevronDown, Plus, Minus, Paintbrush,
  Table, Sparkles, MessageSquare, AlertCircle, Copy, Trash2,
  ChevronUp, ChevronDown as ChevronDownIcon, Layers, Maximize,
  Minimize, Grid, Columns, Clock, Bookmark, ListFilter, Link as LinkIcon
} from 'lucide-react';
import { DEFAULT_WORD_PAGES } from '../data/defaultWordDocument';

// Memoized individual A4 sheet component to ensure typing NEVER triggers DOM re-renders or resets caret position
const A4Sheet = React.memo(function A4Sheet({
  page,
  index,
  totalPages,
  projectTitle,
  fontFamily,
  onActivate,
  onMoveUp,
  onMoveDown,
  onDelete,
  onInput,
  setRef
}) {
  const editorRef = useRef(null);
  const isInitializedRef = useRef(false);

  // Initialize innerHTML strictly once when mounted/reset, NEVER on every keystroke
  useEffect(() => {
    if (editorRef.current && !isInitializedRef.current) {
      editorRef.current.innerHTML = page.contentHtml || '';
      isInitializedRef.current = true;
    }
  }, []);

  return (
    <div
      className="a4-sheet p-10 md:p-14 mb-0 flex flex-col justify-between"
      onClick={onActivate}
    >
      {/* Sheet Top Running Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 text-[11px] text-slate-600 font-medium select-none">
        <span className="truncate uppercase tracking-wider font-semibold">
          {projectTitle || 'GAME DESIGN DOCUMENT'} &bull; BÖLÜM 0{index + 1}
        </span>

        {/* Page Action Controls (hidden on print) */}
        <div className="page-action-badge flex items-center space-x-1.5 no-print">
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px] font-bold">
            Sayfa {index + 1} / {totalPages}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onMoveUp(); }}
            disabled={index === 0}
            className="p-1 rounded hover:bg-slate-100 disabled:opacity-30 text-slate-600"
            title="Yukarı Taşı"
          >
            <ChevronUp size={13} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMoveDown(); }}
            disabled={index === totalPages - 1}
            className="p-1 rounded hover:bg-slate-100 disabled:opacity-30 text-slate-600"
            title="Aşağı Taşı"
          >
            <ChevronDownIcon size={13} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            disabled={totalPages <= 1}
            className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 disabled:opacity-30"
            title="Bu Sayfayı Sil"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Editable Page Body - Uncontrolled in React so native browser cursor/selection is 100% stable */}
      <div
        ref={(el) => {
          editorRef.current = el;
          setRef(el);
        }}
        contentEditable={true}
        suppressContentEditableWarning={true}
        onInput={onInput}
        style={{ fontFamily }}
        className="flex-1 focus:outline-none min-h-[850px] word-page-content"
      />

      {/* Sheet Bottom Running Footer */}
      <div className="pt-3 mt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600 select-none">
        <span className="uppercase tracking-wider font-semibold">
          GAME DESIGN CORE AI &bull; STÜDYO ÖZEL VE GİZLİ
        </span>
        <span className="font-mono font-bold">
          SAYFA {index + 1}
        </span>
      </div>
    </div>
  );
});

export default function WordDocumentEditor({ project, onUpdateProject }) {
  // Array of A4 Pages
  const [pages, setPages] = useState(() => {
    if (project.wordPages && Array.isArray(project.wordPages) && project.wordPages.length > 0) {
      return project.wordPages;
    }
    return DEFAULT_WORD_PAGES;
  });

  const [docVersion, setDocVersion] = useState(1);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [fontFamily, setFontFamily] = useState('PT Sans');
  const [fontSize, setFontSize] = useState(14);
  const [fontSizeInput, setFontSizeInput] = useState('14');
  const [showFontSizeDropdown, setShowFontSizeDropdown] = useState(false);
  const [headingLevel, setHeadingLevel] = useState('Normal');
  const [zoom, setZoom] = useState(100);
  const [layoutMode, setLayoutMode] = useState('vertical'); // 'vertical' or 'grid'
  const [wordCount, setWordCount] = useState(0);
  const [saved, setSaved] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHighlightPicker, setShowHighlightPicker] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Active command states (Bold, Italic, etc.)
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    ul: false,
    ol: false
  });

  // Floating selection mini-bubble (🔗 💬 ··· right over highlighted text)
  const [selectionBubble, setSelectionBubble] = useState({
    visible: false,
    x: 0,
    y: 0
  });

  // Status bar popups / helpers
  const [activeTimer, setActiveTimer] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [showNotesDrawer, setShowNotesDrawer] = useState(false);
  const [pageNotes, setPageNotes] = useState(project.designNotes || '');

  const pageRefs = useRef({});
  const lastSelectionRangeRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const prevProjectIdRef = useRef(project.id);

  // Calculate total words from live DOM elements
  const calculateTotalWords = () => {
    let total = 0;
    Object.values(pageRefs.current).forEach(el => {
      if (el) {
        const text = el.innerText || '';
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        total += words;
      }
    });
    return total;
  };

  // Debounced input handler (updates word count without re-rendering editable divs)
  const handlePageInput = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      const words = calculateTotalWords();
      setWordCount(words);
    }, 400);
  };

  // Extract latest HTML directly from live DOM refs
  const getUpdatedPagesFromDom = () => {
    return pages.map((p, idx) => {
      const ref = pageRefs.current[idx];
      return {
        ...p,
        contentHtml: ref ? ref.innerHTML : p.contentHtml
      };
    });
  };

  // Initial word count & default paragraph styling
  useEffect(() => {
    let total = 0;
    pages.forEach(p => {
      const text = (p.contentHtml || '').replace(/<[^>]*>/g, ' ');
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      total += words;
    });
    setWordCount(total);

    try {
      document.execCommand('defaultParagraphSeparator', false, 'p');
    } catch (e) {
      // ignore
    }
  }, []);

  // When project changes externally
  useEffect(() => {
    if (prevProjectIdRef.current !== project.id) {
      prevProjectIdRef.current = project.id;
      const newPages = (project.wordPages && Array.isArray(project.wordPages) && project.wordPages.length > 0)
        ? project.wordPages
        : DEFAULT_WORD_PAGES;
      pageRefs.current = {};
      setPages(newPages);
      setDocVersion(v => v + 1);
    }
  }, [project.id]);

  // Click outside listener for dropdowns
  useEffect(() => {
    const handleGlobalClick = (e) => {
      if (!e.target.closest('.font-size-picker-container')) {
        setShowFontSizeDropdown(false);
      }
      if (!e.target.closest('.color-picker-container')) {
        setShowColorPicker(false);
      }
      if (!e.target.closest('.highlight-picker-container')) {
        setShowHighlightPicker(false);
      }
    };
    window.addEventListener('mousedown', handleGlobalClick);
    return () => window.removeEventListener('mousedown', handleGlobalClick);
  }, []);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (activeTimer) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeTimer]);

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  // Track selection changes to update button states (B, I, U) and position mini bubble
  useEffect(() => {
    const handleSelectionChange = () => {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) {
        setSelectionBubble({ visible: false, x: 0, y: 0 });
        return;
      }

      // Check if selection is inside one of our A4 pages
      const range = sel.getRangeAt(0);
      let container = range.commonAncestorContainer;
      if (container.nodeType === Node.TEXT_NODE) container = container.parentNode;

      let isInsideDoc = false;
      Object.entries(pageRefs.current).forEach(([idxStr, el]) => {
        if (el && el.contains(container)) {
          isInsideDoc = true;
          const idx = parseInt(idxStr, 10);
          setActivePageIndex(prev => (prev === idx ? prev : idx));
        }
      });

      if (!isInsideDoc || sel.isCollapsed) {
        setSelectionBubble({ visible: false, x: 0, y: 0 });
        if (isInsideDoc) {
          lastSelectionRangeRef.current = range.cloneRange();
          try {
            const comp = window.getComputedStyle(container);
            const px = parseInt(comp.fontSize, 10);
            if (px && !isNaN(px)) {
              setFontSize(px);
              setFontSizeInput(String(px));
            }
          } catch (e) {
            // ignore
          }
        }
        setActiveFormats({
          bold: document.queryCommandState('bold'),
          italic: document.queryCommandState('italic'),
          underline: document.queryCommandState('underline'),
          strike: document.queryCommandState('strikeThrough'),
          ul: document.queryCommandState('insertUnorderedList'),
          ol: document.queryCommandState('insertOrderedList')
        });
        return;
      }

      // Active selection inside document
      lastSelectionRangeRef.current = range.cloneRange();
      const rect = range.getBoundingClientRect();

      // Detect font size of the selected text
      try {
        const comp = window.getComputedStyle(container);
        const px = parseInt(comp.fontSize, 10);
        if (px && !isNaN(px)) {
          setFontSize(px);
          setFontSizeInput(String(px));
        }
      } catch (e) {
        // ignore
      }

      // Position bubble above the selection
      if (rect.width > 0 && rect.height > 0) {
        setSelectionBubble({
          visible: true,
          x: rect.left + rect.width / 2,
          y: rect.top - 12
        });
      }

      setActiveFormats({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strike: document.queryCommandState('strikeThrough'),
        ul: document.queryCommandState('insertUnorderedList'),
        ol: document.queryCommandState('insertOrderedList')
      });
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => document.removeEventListener('selectionchange', handleSelectionChange);
  }, []);

  // Restore saved selection before command execution
  const restoreSelection = () => {
    if (lastSelectionRangeRef.current) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(lastSelectionRangeRef.current);
    }
  };

  // Safe command executor with selection preservation
  const executeCommand = (cmd, value = null) => {
    restoreSelection();
    document.execCommand(cmd, false, value);
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strike: document.queryCommandState('strikeThrough'),
      ul: document.queryCommandState('insertUnorderedList'),
      ol: document.queryCommandState('insertOrderedList')
    });
    handlePageInput();
  };

  const handleHeadingChange = (tag) => {
    setHeadingLevel(tag);
    if (tag === 'Normal') {
      executeCommand('formatBlock', '<p>');
    } else {
      executeCommand('formatBlock', `<${tag.toLowerCase()}>`);
    }
  };

  const handleFontChange = (font) => {
    setFontFamily(font);
    executeCommand('fontName', font);
  };

  // =========================================================================
  // BULLETPROOF FONT SIZE APPLIER
  // Works cleanly on ANY selection (across paragraphs, tables, callouts, lists)
  // or prepares a styled span if cursor is collapsed at a point
  // =========================================================================
  const applyFontSize = (size) => {
    const targetSize = Math.max(8, Math.min(96, parseInt(size, 10) || 14));
    setFontSize(targetSize);
    setFontSizeInput(String(targetSize));
    restoreSelection();

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;

    if (sel.isCollapsed) {
      // If cursor is at a point (no text selected), insert an inline styled span for typing from that point onwards
      const range = sel.getRangeAt(0);
      const span = document.createElement('span');
      span.style.fontSize = `${targetSize}px`;
      span.appendChild(document.createTextNode('\u200B')); // zero-width space
      range.insertNode(span);

      const newRange = document.createRange();
      newRange.setStart(span.firstChild, 1);
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
      lastSelectionRangeRef.current = newRange.cloneRange();
      handlePageInput();
      return;
    }

    // Text is selected:
    // Step 1: Execute native fontSize 7 which wraps all parts of selection across complex elements in <font size="7">
    document.execCommand('fontSize', false, '7');

    // Step 2: Convert all newly created font[size="7"] elements into the exact pixel size
    const fontNodes = document.querySelectorAll('.word-page-content font[size="7"]');
    fontNodes.forEach(node => {
      node.removeAttribute('size');
      node.style.fontSize = `${targetSize}px`;

      // Clear any nested child inline font-size overrides so the parent font-size takes full effect
      node.querySelectorAll('*').forEach(child => {
        if (child.style && child.style.fontSize) {
          child.style.fontSize = '';
        }
      });

      // If parent is a font tag whose only content is this node, update parent
      if (node.parentElement && node.parentElement.tagName === 'FONT' && node.parentElement.childNodes.length === 1) {
        node.parentElement.style.fontSize = `${targetSize}px`;
      }
    });

    // Step 3: Refresh selection reference
    if (sel.rangeCount > 0) {
      lastSelectionRangeRef.current = sel.getRangeAt(0).cloneRange();
    }

    handlePageInput();
  };

  const handleFontSizeStep = (delta) => {
    const current = parseInt(fontSizeInput || fontSize, 10) || 14;
    const next = Math.max(8, Math.min(96, current + delta));
    applyFontSize(next);
  };

  const handleFontSizeInputChange = (val) => {
    setFontSizeInput(val);
  };

  const handleFontSizeInputCommit = () => {
    const parsed = parseInt(fontSizeInput, 10);
    if (!isNaN(parsed) && parsed >= 8 && parsed <= 96) {
      applyFontSize(parsed);
    } else {
      setFontSizeInput(String(fontSize));
    }
  };

  const handleSelectPresetSize = (size) => {
    setShowFontSizeDropdown(false);
    applyFontSize(size);
  };

  const handleApplyColor = (color) => {
    executeCommand('foreColor', color);
    setShowColorPicker(false);
  };

  const handleApplyHighlight = (color) => {
    executeCommand('hiliteColor', color);
    setShowHighlightPicker(false);
  };

  const handleInsertTable = () => {
    const tableHtml = `
      <table>
        <thead>
          <tr>
            <th>Özellik / Parametre</th>
            <th>Açıklama</th>
            <th>Hedef Değer</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Mekanik Adı</strong></td>
            <td>Temel sistem tanımı</td>
            <td>100 ms</td>
          </tr>
          <tr>
            <td><strong>Girdi (Input)</strong></td>
            <td>Tetikleyici tuş kombinasyonu</td>
            <td>Gamepad LB / Sol Tık</td>
          </tr>
        </tbody>
      </table>
      <p></p>
    `;
    executeCommand('insertHTML', tableHtml);
  };

  const handleInsertCallout = (type = 'note') => {
    const calloutHtml = type === 'note'
      ? `<div class="callout-note"><strong>NOT:</strong> Bu özelliği her yönde yapabiliriz (Ön, Arka, Sol, Sağ).</div><p></p>`
      : `<div class="callout-warn"><strong>DİKKAT:</strong> Kritik dengeleme veya ceza uyarısını buraya yazın.</div><p></p>`;
    executeCommand('insertHTML', calloutHtml);
  };

  // Page mutation functions with DOM synchronization
  const handleAddNewPage = (insertIndex) => {
    const currentPages = getUpdatedPagesFromDom();
    const newPage = {
      id: 'page-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 6),
      title: `Sayfa ${currentPages.length + 1}`,
      contentHtml: `<h1>YENİ BÖLÜM BAŞLIĞI</h1><p>Buraya yeni A4 sayfasının oyun tasarım içeriğini yazabilirsiniz...</p>`
    };
    const nextPages = [...currentPages];
    nextPages.splice(insertIndex + 1, 0, newPage);
    pageRefs.current = {};
    setDocVersion(v => v + 1);
    setPages(nextPages);
    setActivePageIndex(insertIndex + 1);
  };

  const handleDeletePage = (index) => {
    if (pages.length <= 1) {
      alert('En az 1 adet A4 sayfası bulunmalıdır.');
      return;
    }
    if (confirm(`Sayfa ${index + 1} silinsin mi?`)) {
      const currentPages = getUpdatedPagesFromDom();
      const nextPages = currentPages.filter((_, idx) => idx !== index);
      pageRefs.current = {};
      setDocVersion(v => v + 1);
      setPages(nextPages);
      setActivePageIndex(Math.max(0, index - 1));
    }
  };

  const handleMovePage = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= pages.length) return;
    const currentPages = getUpdatedPagesFromDom();
    const nextPages = [...currentPages];
    const temp = nextPages[index];
    nextPages[index] = nextPages[targetIndex];
    nextPages[targetIndex] = temp;
    pageRefs.current = {};
    setDocVersion(v => v + 1);
    setPages(nextPages);
    setActivePageIndex(targetIndex);
  };

  const handleSaveToProject = () => {
    const updatedPages = getUpdatedPagesFromDom();
    onUpdateProject(prev => ({
      ...prev,
      wordPages: updatedPages,
      designNotes: pageNotes,
      lastModified: new Date().toISOString().split('T')[0]
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleResetToDefaultTemplate = () => {
    if (confirm('Tüm sayfaları varsayılan A4 demo şablonuna sıfırlamak istiyor musunuz?')) {
      pageRefs.current = {};
      setDocVersion(v => v + 1);
      setPages(DEFAULT_WORD_PAGES);
      setActivePageIndex(0);
      onUpdateProject(prev => ({
        ...prev,
        wordPages: DEFAULT_WORD_PAGES
      }));
    }
  };

  const handlePrintPDF = () => {
    handleSaveToProject();
    window.print();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="word-document-container flex flex-col items-center min-h-screen py-4 px-2 md:px-6 relative select-text pb-28 pt-24">
      {/* Top Header Actions (Save, Reset, Print) */}
      <div className="w-full max-w-[840px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 no-print">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-600/30">
            <FileText size={20} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-white text-base tracking-wide">
                GDD A4 Sayfalı Doküman Stüdyosu
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 border border-cyan-800 text-cyan-300">
                {pages.length} A4 Sayfa
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {wordCount} Kelime &bull; Sayfalar Arası Geçiş & Kamera Takip Çubuğu Aktif
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleResetToDefaultTemplate}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition"
            title="Karakter & Kamera Şablonunu Yeniden Yükle"
          >
            <RefreshCw size={13} />
            <span className="hidden sm:inline">Şablonu Yükle</span>
          </button>

          <button
            onClick={handleSaveToProject}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-600/25"
          >
            {saved ? <Check size={14} /> : <Save size={14} />}
            <span>{saved ? 'Kaydedildi' : 'Kaydet'}</span>
          </button>

          <button
            onClick={handlePrintPDF}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-violet-600/30"
            title="Her sayfayı tam 1 A4 kağıda bölen profesyonel PDF çıktısı"
          >
            <Printer size={15} />
            <span>PDF Çıkart / Yazdır</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          CAMERA-TRACKING FIXED FLOATING TOOLBAR
          (Follows the viewport as you scroll down across all pages smoothly)
          ========================================================================= */}
      <div className="word-toolbar fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#16161a]/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] px-3.5 py-2 flex flex-wrap items-center gap-1.5 text-slate-200 no-print transition-all">
        {/* Heading Dropdown (H1) */}
        <div className="relative flex items-center">
          <select
            value={headingLevel}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => handleHeadingChange(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-xs font-bold text-white focus:outline-none cursor-pointer appearance-none pr-6 hover:bg-slate-800 transition"
          >
            <option value="H1">H1 Başlık</option>
            <option value="H2">H2 Alt Başlık</option>
            <option value="H3">H3 Bölüm</option>
            <option value="Normal">Normal Metin</option>
          </select>
          <ChevronDown size={12} className="absolute right-2 text-slate-400 pointer-events-none" />
        </div>

        {/* Font Family Selector (PT Sans) */}
        <div className="relative flex items-center">
          <select
            value={fontFamily}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => handleFontChange(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none cursor-pointer appearance-none pr-6 hover:bg-slate-800 transition font-sans"
          >
            <option value="PT Sans">PT Sans</option>
            <option value="Inter">Inter</option>
            <option value="Merriweather">Merriweather</option>
            <option value="JetBrains Mono">JetBrains Mono</option>
            <option value="system-ui">System UI</option>
          </select>
          <ChevronDown size={12} className="absolute right-2 text-slate-400 pointer-events-none" />
        </div>

        <div className="h-5 w-[1px] bg-slate-700/60 mx-1"></div>

        {/* =========================================================================
            FONT SIZE CONTROL WITH DIRECT TYPING, STEPPERS & PRESET DROPDOWN
            ========================================================================= */}
        <div className="font-size-picker-container relative flex items-center bg-slate-900 border border-slate-700/80 rounded-xl px-1 py-0.5">
          {/* Minus Button */}
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              handleFontSizeStep(-1);
            }}
            className="p-1 hover:text-white text-slate-400 hover:bg-slate-800 rounded transition"
            title="Yazı Boyutunu Küçült (-)"
          >
            <Minus size={12} />
          </button>

          {/* Editable Number Input */}
          <input
            type="text"
            value={fontSizeInput}
            onFocus={() => {
              const sel = window.getSelection();
              if (sel && sel.rangeCount > 0) {
                lastSelectionRangeRef.current = sel.getRangeAt(0).cloneRange();
              }
            }}
            onChange={(e) => handleFontSizeInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleFontSizeInputCommit();
                e.target.blur();
              }
            }}
            onBlur={handleFontSizeInputCommit}
            className="w-8 text-center text-xs font-mono font-bold text-white bg-transparent focus:outline-none focus:bg-slate-800 rounded py-0.5"
            title="Yazı Boyutu Değeri (Örn: 16, 20, 24)"
          />

          {/* Plus Button */}
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              handleFontSizeStep(1);
            }}
            className="p-1 hover:text-white text-slate-400 hover:bg-slate-800 rounded transition"
            title="Yazı Boyutunu Büyüt (+)"
          >
            <Plus size={12} />
          </button>

          {/* Preset Sizes Dropdown Chevron */}
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              setShowColorPicker(false);
              setShowHighlightPicker(false);
              setShowFontSizeDropdown(!showFontSizeDropdown);
            }}
            className="p-1 hover:text-white text-slate-400 hover:bg-slate-800 rounded transition ml-0.5 border-l border-slate-800"
            title="Hazır Boyut Listesini Aç"
          >
            <ChevronDown size={11} />
          </button>

          {/* Preset Sizes Dropdown Popover */}
          {showFontSizeDropdown && (
            <div className="absolute top-10 left-0 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-1.5 z-50 grid grid-cols-3 gap-1 w-36 animate-in fade-in zoom-in-95 duration-100">
              {[8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 72].map((size) => (
                <button
                  key={size}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelectPresetSize(size);
                  }}
                  className={`px-2 py-1 text-xs font-mono font-bold rounded hover:bg-violet-600 hover:text-white transition ${
                    fontSize === size ? 'bg-violet-600/40 text-violet-300 border border-violet-500/50' : 'text-slate-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="h-5 w-[1px] bg-slate-700/60 mx-1"></div>

        {/* Text Color (A) */}
        <div className="color-picker-container relative">
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              setShowFontSizeDropdown(false);
              setShowHighlightPicker(false);
              setShowColorPicker(!showColorPicker);
            }}
            className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition flex flex-col items-center"
            title="Metin Rengi"
          >
            <span className="font-black text-xs leading-none">A</span>
            <span className="w-3.5 h-1 bg-gradient-to-r from-red-500 via-amber-400 to-cyan-400 rounded-full mt-0.5"></span>
          </button>
          {showColorPicker && (
            <div className="absolute top-10 left-0 bg-slate-900 border border-slate-700 p-2 rounded-xl shadow-xl flex gap-1.5 z-50">
              {['#0f172a', '#1e293b', '#64748b', '#0284c7', '#7c3aed', '#dc2626', '#16a34a', '#d97706'].map(c => (
                <button
                  key={c}
                  onMouseDown={(e) => { e.preventDefault(); handleApplyColor(c); }}
                  className="w-5 h-5 rounded-full border border-white/20 hover:scale-110 transition"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Highlighter / Marker */}
        <div className="highlight-picker-container relative">
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              setShowFontSizeDropdown(false);
              setShowColorPicker(false);
              setShowHighlightPicker(!showHighlightPicker);
            }}
            className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-amber-400 transition"
            title="Vurgulayıcı"
          >
            <Highlighter size={15} />
          </button>
          {showHighlightPicker && (
            <div className="absolute top-10 left-0 bg-slate-900 border border-slate-700 p-2 rounded-xl shadow-xl flex gap-1.5 z-50">
              {['#fef08a', '#bae6fd', '#bbf7d0', '#fbcfe8', '#fed7aa', 'transparent'].map(c => (
                <button
                  key={c}
                  onMouseDown={(e) => { e.preventDefault(); handleApplyHighlight(c); }}
                  className="w-5 h-5 rounded-md border border-white/20 hover:scale-110 transition"
                  style={{ backgroundColor: c === 'transparent' ? '#334155' : c }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bold (B) with onMouseDown preventDefault and active highlight */}
        <button
          onMouseDown={(e) => { e.preventDefault(); executeCommand('bold'); }}
          className={`p-2 rounded-xl transition font-bold ${
            activeFormats.bold
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
              : 'hover:bg-slate-800 text-slate-300 hover:text-white'
          }`}
          title="Seçili Metni Kalın Yap (B)"
        >
          <Bold size={15} />
        </button>

        {/* Italic (I) */}
        <button
          onMouseDown={(e) => { e.preventDefault(); executeCommand('italic'); }}
          className={`p-2 rounded-xl transition italic ${
            activeFormats.italic
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
              : 'hover:bg-slate-800 text-slate-300 hover:text-white'
          }`}
          title="İtalik Yap (I)"
        >
          <Italic size={15} />
        </button>

        {/* Underline (U) */}
        <button
          onMouseDown={(e) => { e.preventDefault(); executeCommand('underline'); }}
          className={`p-2 rounded-xl transition underline ${
            activeFormats.underline
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
              : 'hover:bg-slate-800 text-slate-300 hover:text-white'
          }`}
          title="Altı Çizili Yap (U)"
        >
          <Underline size={15} />
        </button>

        {/* Strikethrough (S) */}
        <button
          onMouseDown={(e) => { e.preventDefault(); executeCommand('strikeThrough'); }}
          className={`p-2 rounded-xl transition ${
            activeFormats.strike
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
              : 'hover:bg-slate-800 text-slate-300 hover:text-white'
          }`}
          title="Üstü Çizili"
        >
          <Strikethrough size={15} />
        </button>

        <div className="h-5 w-[1px] bg-slate-700/60 mx-1"></div>

        {/* Alignment */}
        <button onMouseDown={(e) => { e.preventDefault(); executeCommand('justifyLeft'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition" title="Sola Hizala">
          <AlignLeft size={15} />
        </button>
        <button onMouseDown={(e) => { e.preventDefault(); executeCommand('justifyCenter'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition" title="Ortala">
          <AlignCenter size={15} />
        </button>
        <button onMouseDown={(e) => { e.preventDefault(); executeCommand('justifyRight'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition" title="Sağa Hizala">
          <AlignRight size={15} />
        </button>
        <button onMouseDown={(e) => { e.preventDefault(); executeCommand('justifyFull'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition" title="İki Yana Yasla">
          <AlignJustify size={15} />
        </button>

        <div className="h-5 w-[1px] bg-slate-700/60 mx-1"></div>

        {/* Lists */}
        <button
          onMouseDown={(e) => { e.preventDefault(); executeCommand('insertUnorderedList'); }}
          className={`p-2 rounded-xl transition ${
            activeFormats.ul ? 'bg-violet-600 text-white' : 'hover:bg-slate-800 text-slate-300 hover:text-white'
          }`}
          title="Madde İşaretli Liste"
        >
          <List size={15} />
        </button>
        <button
          onMouseDown={(e) => { e.preventDefault(); executeCommand('insertOrderedList'); }}
          className={`p-2 rounded-xl transition ${
            activeFormats.ol ? 'bg-violet-600 text-white' : 'hover:bg-slate-800 text-slate-300 hover:text-white'
          }`}
          title="Numaralandırılmış Liste"
        >
          <ListOrdered size={15} />
        </button>

        <div className="h-5 w-[1px] bg-slate-700/60 mx-1"></div>

        {/* Insert Elements */}
        <button onMouseDown={(e) => { e.preventDefault(); handleInsertTable(); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-cyan-400 transition" title="Tablo Ekle">
          <Table size={15} />
        </button>
        <button onMouseDown={(e) => { e.preventDefault(); handleInsertCallout('note'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-blue-400 transition" title="NOT Kutusu Ekle">
          <MessageSquare size={15} />
        </button>
        <button onMouseDown={(e) => { e.preventDefault(); handleInsertCallout('warn'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-amber-400 transition" title="DİKKAT Kutusu Ekle">
          <AlertCircle size={15} />
        </button>
        <button onMouseDown={(e) => { e.preventDefault(); executeCommand('removeFormat'); }} className="p-2 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-rose-400 transition" title="Biçimlendirmeyi Temizle">
          <Paintbrush size={15} />
        </button>
      </div>

      {/* =========================================================================
          FLOATING INLINE SELECTION BUBBLE
          (🔗 💬 ··· right over highlighted text)
          ========================================================================= */}
      {selectionBubble.visible && (
        <div
          className="fixed z-50 -translate-x-1/2 -translate-y-full bg-slate-950/95 backdrop-blur-xl border border-slate-700 shadow-2xl rounded-xl px-2 py-1 flex items-center space-x-1 animate-in fade-in zoom-in-95 duration-100 no-print"
          style={{ left: `${selectionBubble.x}px`, top: `${selectionBubble.y}px` }}
        >
          <button
            onMouseDown={(e) => { e.preventDefault(); executeCommand('bold'); }}
            className={`p-1.5 rounded-lg text-xs font-bold transition ${activeFormats.bold ? 'bg-violet-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            title="Kalın"
          >
            <Bold size={13} />
          </button>
          <button
            onMouseDown={(e) => { e.preventDefault(); executeCommand('italic'); }}
            className={`p-1.5 rounded-lg text-xs transition ${activeFormats.italic ? 'bg-violet-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            title="İtalik"
          >
            <Italic size={13} />
          </button>
          <button
            onMouseDown={(e) => { e.preventDefault(); executeCommand('underline'); }}
            className={`p-1.5 rounded-lg text-xs transition ${activeFormats.underline ? 'bg-violet-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            title="Altı Çizili"
          >
            <Underline size={13} />
          </button>

          <div className="h-4 w-[1px] bg-slate-700 mx-0.5"></div>

          {/* Quick Font Size Controls in Mini Bubble */}
          <div className="flex items-center space-x-0.5 bg-slate-900/90 rounded-lg px-1 py-0.5 border border-slate-700/60">
            <button
              onMouseDown={(e) => {
                e.preventDefault();
                handleFontSizeStep(-1);
              }}
              className="px-1 py-0.5 hover:text-white text-slate-400 hover:bg-slate-800 rounded transition text-[11px] font-bold"
              title="Yazıyı Küçült (-1)"
            >
              A-
            </button>
            <span className="text-[11px] font-mono font-bold text-violet-300 px-1 select-none">
              {fontSize}
            </span>
            <button
              onMouseDown={(e) => {
                e.preventDefault();
                handleFontSizeStep(1);
              }}
              className="px-1 py-0.5 hover:text-white text-slate-400 hover:bg-slate-800 rounded transition text-[11px] font-bold"
              title="Yazıyı Büyüt (+1)"
            >
              A+
            </button>
          </div>

          <div className="h-4 w-[1px] bg-slate-700 mx-0.5"></div>

          <button
            onMouseDown={(e) => {
              e.preventDefault();
              const url = prompt('Bağlantı adresi girin (URL):', 'https://');
              if (url) executeCommand('createLink', url);
            }}
            className="p-1.5 rounded-lg text-xs text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition"
            title="Bağlantı Ekle (Link)"
          >
            <LinkIcon size={13} />
          </button>

          <button
            onMouseDown={(e) => {
              e.preventDefault();
              setShowNotesDrawer(true);
            }}
            className="p-1.5 rounded-lg text-xs text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition"
            title="Tasarım Notu Ekle"
          >
            <MessageSquare size={13} />
          </button>

          <button
            onMouseDown={(e) => {
              e.preventDefault();
              handleApplyHighlight('#fef08a');
            }}
            className="p-1.5 rounded-lg text-xs text-slate-300 hover:text-amber-300 hover:bg-slate-800 transition"
            title="Sarı Fosforlu Kalemle Vurgula"
          >
            <Highlighter size={13} />
          </button>
        </div>
      )}

      {/* =========================================================================
          MULTI-PAGE A4 CANVAS AREA (WITH REALISTIC PAGE TRANSITION GAPS)
          ========================================================================= */}
      <div
        className={`w-full flex ${layoutMode === 'grid' ? 'flex-row flex-wrap justify-center gap-8' : 'flex-col items-center'} transition-all`}
        style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
      >
        {pages.map((page, index) => (
          <React.Fragment key={`${docVersion}-${page.id}`}>
            <A4Sheet
              page={page}
              index={index}
              totalPages={pages.length}
              projectTitle={project.concept?.title}
              fontFamily={fontFamily}
              onActivate={() => setActivePageIndex(index)}
              onMoveUp={() => handleMovePage(index, -1)}
              onMoveDown={() => handleMovePage(index, 1)}
              onDelete={() => handleDeletePage(index)}
              onInput={handlePageInput}
              setRef={(el) => { pageRefs.current[index] = el; }}
            />

            {/* Dark Page Gap / Transition between A4 Sheets */}
            {index < pages.length - 1 && (
              <div className="page-transition-gap my-6 no-print group">
                <div className="page-transition-line"></div>
                <div className="z-10 flex items-center space-x-2">
                  <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-500 border border-slate-800">
                    ▲ Sayfa 0{index + 1} Sonu
                  </span>
                  <button
                    onClick={() => handleAddNewPage(index)}
                    className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 hover:bg-violet-600 border border-slate-700 hover:border-violet-500 text-slate-300 hover:text-white text-[11px] font-bold transition shadow-lg"
                    title="Bu iki sayfanın arasına yeni A4 sayfası ekle"
                  >
                    <Plus size={12} />
                    <span>Araya A4 Sayfa Ekle</span>
                  </button>
                  <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-500 border border-slate-800">
                    Sayfa 0{index + 2} Başlangıcı ▼
                  </span>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}

        {/* Bottom Append Page Button */}
        <div className="w-full max-w-[816px] flex justify-center mt-6 mb-12 no-print">
          <button
            onClick={() => handleAddNewPage(pages.length - 1)}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-dashed border-slate-700 hover:border-violet-500 text-slate-300 hover:text-white text-xs font-bold transition shadow-xl"
          >
            <Plus size={15} className="text-violet-400" />
            <span>Dokümana Yeni A4 Sayfası Ekle</span>
          </button>
        </div>
      </div>

      {/* Floating Bottom Status Bar */}
      <div className="bottom-status-bar fixed bottom-3 left-1/2 -translate-x-1/2 z-40 bg-[#0c0d12]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl px-4 py-2 flex items-center justify-between w-[92%] max-w-4xl text-xs text-slate-300 no-print">
        {/* Left Side: Notlar, Plan, Zamanlayıcı */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowNotesDrawer(!showNotesDrawer)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg transition ${
              showNotesDrawer ? 'bg-violet-900 text-white font-bold' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark size={14} className="text-violet-400" />
            <span>Notlar</span>
          </button>

          <button
            onClick={() => alert(`Toplam ${pages.length} A4 Sayfası ve ${wordCount} Kelime hazırlandı.`)}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <ListFilter size={14} className="text-cyan-400" />
            <span>Plan</span>
          </button>

          <button
            onClick={() => setActiveTimer(!activeTimer)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg transition ${
              activeTimer ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
            title="Okuma & Çalışma Zamanlayıcısı"
          >
            <Clock size={14} className={activeTimer ? 'animate-spin text-emerald-400' : 'text-amber-400'} />
            <span className="font-mono">{activeTimer ? formatTimer(timerSeconds) : 'Zamanlayıcı'}</span>
          </button>
        </div>

        {/* Right Side: Zoom Slider, %100, Sayfalar 1/1, Grid Icon, Fullscreen */}
        <div className="flex items-center space-x-4">
          {/* Zoom Slider */}
          <div className="hidden sm:flex items-center space-x-2">
            <button onClick={() => setZoom(z => Math.max(50, z - 10))} className="text-slate-400 hover:text-white">
              <Minus size={12} />
            </button>
            <input
              type="range"
              min="50"
              max="150"
              step="5"
              value={zoom}
              onChange={(e) => setZoom(parseInt(e.target.value))}
              className="w-20 accent-violet-500 cursor-pointer h-1 bg-slate-800 rounded-lg"
            />
            <button onClick={() => setZoom(z => Math.min(150, z + 10))} className="text-slate-400 hover:text-white">
              <Plus size={12} />
            </button>
          </div>

          {/* Zoom Percentage */}
          <button
            onClick={() => setZoom(100)}
            className="font-mono text-xs text-slate-400 hover:text-cyan-400 font-bold transition w-10 text-center"
            title="Zoom Sıfırla (%100)"
          >
            %{zoom}
          </button>

          {/* Page Counter Indicator (Sayfalar 1/2) */}
          <div className="flex items-center space-x-1 font-medium text-slate-400">
            <span>Sayfalar</span>
            <span className="font-mono text-white font-bold bg-slate-800 px-2 py-0.5 rounded">
              {activePageIndex + 1} / {pages.length}
            </span>
          </div>

          {/* Layout Toggle (Vertical vs Grid) */}
          <button
            onClick={() => setLayoutMode(l => l === 'vertical' ? 'grid' : 'vertical')}
            className={`p-1.5 rounded-lg transition ${
              layoutMode === 'grid' ? 'bg-violet-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
            title={layoutMode === 'vertical' ? 'İkili Sayfa Izgarasına Geç' : 'Dikey Akışa Geç'}
          >
            <Grid size={15} />
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
            title="Tam Ekran"
          >
            {isFullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
          </button>
        </div>
      </div>

      {/* Floating Notes Drawer if opened */}
      {showNotesDrawer && (
        <div className="fixed bottom-16 left-6 z-50 w-80 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">Hızlı Tasarım Notları</span>
            <button onClick={() => setShowNotesDrawer(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
          </div>
          <textarea
            value={pageNotes}
            onChange={(e) => setPageNotes(e.target.value)}
            placeholder="Aklınıza gelen fikirleri veya eklenmesi gereken kuralları buraya not alın..."
            rows={5}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-violet-500"
          />
        </div>
      )}
    </div>
  );
}

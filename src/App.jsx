import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AiChatDrawer from './components/AiChatDrawer';
import CommandPalette from './components/CommandPalette';
import SettingsModal from './components/SettingsModal';
import WordDocumentEditor from './components/WordDocumentEditor';

// Module Components
import ConceptBuilder from './components/modules/ConceptBuilder';
import GddGenerator from './components/modules/GddGenerator';
import MechanicBuilder from './components/modules/MechanicBuilder';
import MechanicDependency from './components/modules/MechanicDependency';
import SystemBuilder from './components/modules/SystemBuilder';
import BossDesigner from './components/modules/BossDesigner';
import LevelDesigner from './components/modules/LevelDesigner';
import ProgressionDesigner from './components/modules/ProgressionDesigner';
import EconomyDesigner from './components/modules/EconomyDesigner';
import ObjectiveGenerator from './components/modules/ObjectiveGenerator';
import BalanceSheet from './components/modules/BalanceSheet';
import ConsistencyChecker from './components/modules/ConsistencyChecker';
import MissingDesignDetector from './components/modules/MissingDesignDetector';
import DesignCritic from './components/modules/DesignCritic';
import TaskGenerator from './components/modules/TaskGenerator';
import ExportStudio from './components/modules/ExportStudio';
import VersionHistory from './components/modules/VersionHistory';
import GlobalSearch from './components/modules/GlobalSearch';

import { SAMPLE_PROJECTS } from './data/sampleProjects';
import { MODULES } from './data/modules';

export default function App() {
  // Load initial projects from localStorage or default sample projects
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('gdd_projects_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading projects from localStorage', e);
    }
    return SAMPLE_PROJECTS;
  });

  const [currentProjectId, setCurrentProjectId] = useState(() => {
    return localStorage.getItem('gdd_current_project_id') || 'chrono-soul';
  });

  const [viewMode, setViewMode] = useState('word'); // Default to 'word' or 'modular' - user asked specifically for word mode!
  const [activeModule, setActiveModule] = useState('concept');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('gdd_projects_v2', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('gdd_current_project_id', currentProjectId);
  }, [currentProjectId]);

  // Global Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle Command Palette with Ctrl+K or '/'
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
      // Toggle Assistant with Ctrl+B
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        setIsAssistantOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0] || SAMPLE_PROJECTS[0];

  const handleUpdateCurrentProject = (updater) => {
    setProjects(prev => prev.map(p => {
      if (p.id === currentProjectId) {
        const next = typeof updater === 'function' ? updater(p) : updater;
        return {
          ...next,
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    }));
  };

  const handleNewProject = () => {
    const newId = 'proj-' + Date.now().toString(36);
    const newProj = {
      id: newId,
      name: 'Yeni Oyun Projesi',
      version: '0.1.0',
      lastModified: new Date().toISOString().split('T')[0],
      concept: {
        title: 'Yeni Oyun Projesi',
        slogan: 'Kısa ve etkileyici bir oyun sloganı...',
        genre: 'Action RPG',
        subgenres: 'Roguelike, Taktiksel',
        camera: '3rd Person Dinamik',
        visualStyle: 'Stilize 3D, Unreal Engine 5',
        platforms: 'PC, Konsollar',
        bartleType: 'Achiever (%50) & Explorer (%30)',
        themes: 'Keşif, Mücadele, Gizem',
        references: 'Elden Ring, Hades',
        usp: 'Benzersiz oyun mekaniği...'
      },
      gdd: {
        executiveSummary: 'Proje hakkında yönetici özeti...',
        coreLoop: '1. Keşif -> 2. Savaş -> 3. Gelişim -> 4. Boss Karşılaşması',
        mechanicsOverview: 'Temel mekanik özetleri...',
        worldbuilding: 'Oyun dünyasının tarihi ve coğrafyası...',
        artAudioDirection: 'Sanat ve ses vizyonu...',
        technicalScope: 'Hedef platformlar ve performans hedefleri...'
      },
      mechanics: [],
      dependency: {
        mapSummary: 'Mekanik bağımlılık özeti',
        dependencyList: [],
        mermaid: `graph TD\n  A[Temel Mekanik] --> B[Gelişmiş Mekanik]`
      },
      systems: [],
      bosses: [],
      levels: [],
      progression: {
        vectors: ['Karakter Seviyesi', 'Yetenek Ağacı', 'Ekipman'],
        earlyGame: 'Başlangıç adımları...',
        midGame: 'Orta seviye kilit açılımları...',
        lateGame: 'Son aşama ustalık...',
        milestones: ['Milestone 1'],
        mermaid: `graph LR\n  A[Erken] --> B[Orta] --> C[Geç]`
      },
      economy: {
        currencies: [{ name: 'Altın', type: 'Temel Para', desc: 'Genel harcamalar' }],
        sources: 'Görevler ve düşmanlar',
        sinks: 'Teçhizat alımları',
        balanceStrategy: 'Dengeli ekonomi',
        craftingFlow: 'Temel tarifler'
      },
      objectives: [],
      balanceSheet: [],
      consistency: { status: 'Temiz', score: 100, conflicts: [], thematicDrift: 'Uyumlu' },
      missingDesign: [],
      critic: { funFactor: '9.0 / 10', frustrationRisk: 'Düşük', learningCurve: 'Dengeli', recommendations: [] },
      tasks: [],
      versionHistory: [
        {
          version: 'v0.1.0',
          date: new Date().toISOString().split('T')[0],
          author: 'Game Design Core AI',
          added: ['İlk proje taslağı oluşturuldu'],
          changed: [],
          deprecated: [],
          fixed: []
        }
      ]
    };

    setProjects(prev => [newProj, ...prev]);
    setCurrentProjectId(newId);
    setActiveModule('concept');
  };

  const handleLoadSampleProject = (sampleId) => {
    const found = SAMPLE_PROJECTS.find(p => p.id === sampleId);
    if (found) {
      setProjects(prev => {
        const exists = prev.some(p => p.id === sampleId);
        if (exists) {
          return prev.map(p => p.id === sampleId ? JSON.parse(JSON.stringify(found)) : p);
        }
        return [JSON.parse(JSON.stringify(found)), ...prev];
      });
      setCurrentProjectId(sampleId);
    }
  };

  const handleDeleteProject = (projectIdToDelete) => {
    if (projects.length <= 1) {
      alert('En az bir oyun projesi bulunmalıdır. Tüm projeleri silemezsiniz.');
      return false;
    }

    const remaining = projects.filter(p => p.id !== projectIdToDelete);
    setProjects(remaining);

    if (currentProjectId === projectIdToDelete) {
      if (remaining.length > 0) {
        setCurrentProjectId(remaining[0].id);
      }
    }

    return true;
  };

  // Render the current active module component
  const renderActiveModuleComponent = () => {
    switch (activeModule) {
      case 'concept':
        return <ConceptBuilder project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'gdd':
        return <GddGenerator project={currentProject} onUpdateProject={handleUpdateCurrentProject} onOpenWordEditor={() => setViewMode('word')} />;
      case 'mechanic':
        return <MechanicBuilder project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'dependency':
        return <MechanicDependency project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'system':
        return <SystemBuilder project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'boss':
        return <BossDesigner project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'level':
        return <LevelDesigner project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'progression':
        return <ProgressionDesigner project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'economy':
        return <EconomyDesigner project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'objective':
        return <ObjectiveGenerator project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'balance':
        return <BalanceSheet project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'consistency':
        return <ConsistencyChecker project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'missing':
        return <MissingDesignDetector project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'critic':
        return <DesignCritic project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'tasks':
        return <TaskGenerator project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'export':
        return <ExportStudio project={currentProject} onOpenWordEditor={() => setViewMode('word')} />;
      case 'version':
        return <VersionHistory project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
      case 'search':
        return <GlobalSearch project={currentProject} onSelectModule={setActiveModule} />;
      default:
        return <ConceptBuilder project={currentProject} onUpdateProject={handleUpdateCurrentProject} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        projects={projects}
        currentProjectId={currentProjectId}
        onSelectProject={setCurrentProjectId}
        onNewProject={handleNewProject}
        onDeleteProject={handleDeleteProject}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
      />

      {/* Main Studio Body */}
      {viewMode === 'word' ? (
        /* Word Document & PDF Studio View */
        <main className="flex-1 overflow-y-auto bg-[#0a0d14] p-3 md:p-6">
          <WordDocumentEditor
            project={currentProject}
            onUpdateProject={handleUpdateCurrentProject}
          />
        </main>
      ) : (
        /* 18 Modular Studio View */
        <div className="flex-1 flex overflow-hidden">
          {/* 18 Modules Sidebar */}
          <Sidebar
            activeModule={activeModule}
            onSelectModule={setActiveModule}
            project={currentProject}
          />

          {/* Content Stage View */}
          <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gradient-to-b from-[#0d121d] via-[#0a0d14] to-[#080a0f]">
            <div className="max-w-6xl mx-auto space-y-6">
              {renderActiveModuleComponent()}
            </div>
          </main>
        </div>
      )}

      {/* Senior Game Architect AI Assistant Sidecar Drawer */}
      <AiChatDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        project={currentProject}
        onUpdateProject={handleUpdateCurrentProject}
        activeModule={activeModule}
        onSelectModule={(modId) => {
          setActiveModule(modId);
          setViewMode('modular');
        }}
      />

      {/* Quick Launch Command Palette (Ctrl+K or /) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectModule={(modId) => {
          setActiveModule(modId);
          setViewMode('modular');
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        project={currentProject}
        onUpdateProject={handleUpdateCurrentProject}
        onLoadSampleProject={handleLoadSampleProject}
      />
    </div>
  );
}

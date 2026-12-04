import { useState } from 'react';
import { Header } from './components/Header';
import { OverviewPage } from './components/OverviewPage';
import { ArchitecturePage } from './components/ArchitecturePage';
import { DocsPage } from './components/DocsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      <div className="flex-1">
        {activeTab === 'overview' && <OverviewPage onNavigate={setActiveTab} />}
        {activeTab === 'architecture' && <ArchitecturePage onNavigate={setActiveTab} />}
        {activeTab === 'docs' && <DocsPage />}
      </div>

      <footer className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-gray-600 sm:flex-row sm:px-6 lg:px-8">
          <p>Gatherly (Huddle) — Host Application Integration Portal</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setActiveTab('docs');
                window.scrollTo({ top: 0 });
              }}
              className="font-semibold text-orange-700 hover:underline"
            >
              Integration Docs
            </button>
            <a
              href="https://microservice.gahiresync.com/api/docs/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-gray-700 hover:text-orange-700 hover:underline"
            >
              Swagger API
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

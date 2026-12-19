import { useState } from 'react';
import { DetailModal } from './components/DetailModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { AiInnovationPage } from './pages/AiInnovationPage';
import { ContactPage } from './pages/ContactPage';
import { EducationPage } from './pages/EducationPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { VisionPage } from './pages/VisionPage';
import { WebDevPage } from './pages/WebDevPage';
import { NewsArticle, PageRoute, ProjectItem } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(
    undefined
  );
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(
    null
  );

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConsultWithTopic = (topic: string) => {
    setSelectedTopic(topic);
    navigateTo('contact');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onSelectArticle={setSelectedArticle}
          />
        );
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'vision':
        return <VisionPage onNavigate={navigateTo} />;
      case 'services':
        return <ServicesPage onNavigate={navigateTo} />;
      case 'web-dev':
        return (
          <WebDevPage
            onNavigate={navigateTo}
            onSelectTopic={setSelectedTopic}
          />
        );
      case 'education':
        return (
          <EducationPage
            onNavigate={navigateTo}
            onSelectTopic={setSelectedTopic}
          />
        );
      case 'ai-innovation':
        return (
          <AiInnovationPage
            onNavigate={navigateTo}
            onSelectTopic={setSelectedTopic}
          />
        );
      case 'projects':
        return (
          <ProjectsPage
            onNavigate={navigateTo}
            onSelectProject={setSelectedProject}
            onSelectTopic={setSelectedTopic}
          />
        );
      case 'news':
        return <NewsPage onSelectArticle={setSelectedArticle} />;
      case 'contact':
        return <ContactPage initialTopic={selectedTopic} />;
      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onSelectArticle={setSelectedArticle}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigateTo} onOpenLegal={setLegalModal} />

      <DetailModal
        article={selectedArticle}
        project={selectedProject}
        legal={legalModal}
        onClose={() => {
          setSelectedArticle(null);
          setSelectedProject(null);
          setLegalModal(null);
        }}
        onConsult={handleConsultWithTopic}
      />
    </div>
  );
}

import { useState } from 'react';
import type { Project } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkGrid } from './components/SelectedWorkGrid';
import { AboutCapabilities } from './components/AboutCapabilities';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#1C261B] flex flex-col">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="no-print flex-1">
        <HeroSection
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenResume={() => setResumeOpen(true)}
          isAnyModalOpen={Boolean(selectedProject) || resumeOpen}
        />

        <SelectedWorkGrid onSelectProject={(project) => setSelectedProject(project)} />

        <AboutCapabilities />
      </main>

      <ContactFooter onOpenResume={() => setResumeOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;

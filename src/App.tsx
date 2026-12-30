import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlatformSection } from './components/PlatformSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StatementSection } from './components/StatementSection';
import { ReasonsSection } from './components/ReasonsSection';
import { BlogsSection } from './components/BlogsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SunStudy3DSection } from './components/SunStudy3DSection';
import { AppointmentSection } from './components/AppointmentSection';
import { FooterSection } from './components/FooterSection';
import { BlogModal, ProjectModal, SignInModal } from './components/Modals';
import { Preloader } from './components/Preloader';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import type { BlogPost, ProjectRecord } from './config/siteConfig';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Preloader />
      <Header onOpenSignIn={() => setSignInOpen(true)} />

      <main>
        <HeroSection />
        <PlatformSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <StatementSection />
        <ReasonsSection />
        <BlogsSection onSelectPost={setSelectedPost} />
        <ReviewsSection />
        <SunStudy3DSection />
        <AppointmentSection />
      </main>

      <FooterSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookViewing={scrollToAppointment}
      />
      <BlogModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onBookConsultation={scrollToAppointment}
      />
      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
      <WhatsAppFloat />
    </div>
  );
}

export default App;

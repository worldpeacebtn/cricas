import { useState } from 'react';
import HeaderNav from './components/HeaderNav';
import CaseOverview from './components/CaseOverview';
import IncidentsGrid from './components/IncidentsGrid';
import Timeline from './components/Timeline';
import Profiles from './components/Profiles';
import DamageSummary from './components/DamageSummary';
import LawsSidebar from './components/LawsSidebar';
import ProjectsShowcase from './components/ProjectsShowcase';
import EvidenceViewer from './components/EvidenceViewer';
import Footer from './components/Footer';
//import HoloBackground from './three/HoloBackground';
import caseData from './data/caseData.json';

function App() {
  const [evidenceViewer, setEvidenceViewer] = useState({
    isOpen: false,
    url: '',
    title: ''
  });

  const openEvidenceViewer = (url, title) => {
    setEvidenceViewer({
      isOpen: true,
      url,
      title
    });
  };

  const closeEvidenceViewer = () => {
    setEvidenceViewer({
      isOpen: false,
      url: '',
      title: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative">
      "HoloBackground /"
      
      <HeaderNav />
      
      <main className="relative z-10 pt-16">
        <CaseOverview overview={caseData.overview} />
        
        <div id="incidents">
          <IncidentsGrid 
            incidents={caseData.incidents} 
            onEvidenceClick={openEvidenceViewer}
          />
        </div>
        
        <div id="timeline">
          <Timeline timeline={caseData.timeline} />
        </div>
        
        <div id="profiles">
          <Profiles profiles={caseData.profiles} />
        </div>
        
        <div id="damage">
          <DamageSummary damage={caseData.damage} />
        </div>
        
        <ProjectsShowcase 
          projects={caseData.projects} 
          onEvidenceClick={openEvidenceViewer}
        />
      </main>
      
      <LawsSidebar laws={caseData.laws} />
      
      <EvidenceViewer
        isOpen={evidenceViewer.isOpen}
        onClose={closeEvidenceViewer}
        evidenceUrl={evidenceViewer.url}
        evidenceTitle={evidenceViewer.title}
      />
      
      <Footer />
    </div>
  );
}

export default App;
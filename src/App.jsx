import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { WhyChoose } from './components/WhyChoose';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [selectedTopic, setSelectedTopic] = useState('Website Development');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const handleSelectTopic = (topic) => {
    setSelectedTopic(topic);
    setInquirySubmitted(false);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onStartProject={() => handleSelectTopic('Website Development')} />

      <main id="main-content">
        <Hero onStartProject={() => handleSelectTopic('Website Development')} />
        <About />
        <Services onSelectService={handleSelectTopic} />
        <Products onSelectProduct={(name) => handleSelectTopic(`${name} Demo`)} />
        <WhyChoose />
        <TechStack />
        <Contact
          selectedTopic={selectedTopic}
          onTopicChange={handleSelectTopic}
          submitted={inquirySubmitted}
          onSubmittedChange={setInquirySubmitted}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProcessChart } from './components/ProcessChart';
import { CostChart } from './components/CostChart';
import { CommunityData } from './components/CommunityData';
import { OpenSource } from './components/OpenSource';
import { Footer } from './components/Footer';
import { SectionId } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HOME);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 selection:bg-amber-200 selection:text-amber-900">
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />
      <main>
        <Hero scrollToSection={scrollToSection} />
        <div id={SectionId.ABOUT} className="py-12 bg-stone-100 text-center px-4">
             <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-stone-800 mb-4">关于项目背景</h2>
                <p className="text-stone-600 leading-relaxed">
                    我们生活在上海，咖啡馆数量全球第一，每天产生海量咖啡渣（湿垃圾）。
                    同时，大量PLA吸管和PETG透明杯子被作为干垃圾丢弃。
                    我们想做一个大胆的实验：把这些没人要的生物质废物和废弃塑料结合在一起，
                    让干湿垃圾在我们的实验室里实现循环利用。
                </p>
             </div>
        </div>
        <ProcessChart />
        <CostChart />
        <CommunityData />
        <OpenSource />
      </main>
      <Footer />
    </div>
  );
}

export default App;
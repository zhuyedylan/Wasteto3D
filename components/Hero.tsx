import React from 'react';
import { ArrowRight, Coffee, Leaf, Printer } from 'lucide-react';
import { SectionId } from '../types';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
}

export const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section id={SectionId.HOME} className="relative pt-20 pb-32 flex content-center items-center justify-center min-h-screen bg-stone-900 overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 w-full h-full bg-stone-900 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center opacity-20"></div>
      <div className="absolute top-0 w-full h-full bg-gradient-to-b from-transparent to-stone-900"></div>

      <div className="container relative mx-auto px-4">
        <div className="items-center flex flex-wrap">
          <div className="w-full lg:w-8/12 px-4 mx-auto text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 mr-2 animate-pulse"></span>
              Hogwarts Girls STEM Project
            </div>
            
            <h1 className="text-white font-bold text-5xl sm:text-6xl leading-tight mb-6">
              从废品到 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">3D打印</span>
            </h1>
            <p className="mt-4 text-xl text-stone-300 font-light mb-8 max-w-2xl mx-auto">
              家庭材料科技换新计划：将咖啡渣与废弃吸管(PLA/PETG)转化为高性能3D打印线材。
              <br/>
              <span className="italic opacity-80 text-lg block mt-2">"塑"战速决，"啡"同凡响</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection(SectionId.OPEN_SOURCE)}
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center"
              >
                加入开源计划
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button 
                 onClick={() => scrollToSection(SectionId.PROCESS)}
                 className="bg-transparent border-2 border-stone-500 text-stone-300 hover:border-stone-300 hover:text-white py-3 px-8 rounded-full font-semibold transition-colors"
              >
                查看工艺流程
              </button>
            </div>
          </div>
        </div>
        
        {/* Features Grid */}
        <div className="flex flex-wrap justify-center gap-8 mt-20">
            <div className="bg-stone-800/50 backdrop-blur border border-stone-700 p-6 rounded-xl w-full sm:w-64 text-center">
                <div className="bg-stone-700/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Coffee className="text-amber-500" />
                </div>
                <h3 className="text-white font-semibold mb-2">咖啡渣循环</h3>
                <p className="text-stone-400 text-sm">利用上海海量湿垃圾，赋予废弃生物质新生。</p>
            </div>
             <div className="bg-stone-800/50 backdrop-blur border border-stone-700 p-6 rounded-xl w-full sm:w-64 text-center">
                <div className="bg-stone-700/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="text-emerald-500" />
                </div>
                <h3 className="text-white font-semibold mb-2">化学改性</h3>
                <p className="text-stone-400 text-sm">ESO与柠檬酸作为"化学胶水"，解决脆性问题。</p>
            </div>
             <div className="bg-stone-800/50 backdrop-blur border border-stone-700 p-6 rounded-xl w-full sm:w-64 text-center">
                <div className="bg-stone-700/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Printer className="text-blue-500" />
                </div>
                <h3 className="text-white font-semibold mb-2">家庭微工厂</h3>
                <p className="text-stone-400 text-sm">跑通清洗、造粒到打印全流程，成本仅市场价1/3。</p>
            </div>
        </div>
      </div>
    </section>
  );
};
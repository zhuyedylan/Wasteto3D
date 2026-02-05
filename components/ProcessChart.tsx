import React from 'react';
import { SectionId } from '../types';
import { Beaker, Wind, Scale, Settings } from 'lucide-react';

export const ProcessChart: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "火眼金睛 - 分选",
      desc: "利用盐水密度浮力，分离PP瓶盖(上浮)与PLA/PETG(沉底)。",
      icon: <Scale className="w-8 h-8 text-blue-600" />,
      color: "border-blue-500 bg-blue-50"
    },
    {
      id: 2,
      title: "深度除湿 - 预处理",
      desc: "咖啡渣100℃，PLA 80℃，PETG 65℃ 烘干8小时，防止水解。",
      icon: <Wind className="w-8 h-8 text-orange-600" />,
      color: "border-orange-500 bg-orange-50"
    },
    {
      id: 3,
      title: "分子手术室 - 改性",
      desc: "混合基体废料+咖啡渣+ESO(扩链剂)+柠檬酸(偶联剂)。",
      icon: <Beaker className="w-8 h-8 text-purple-600" />,
      color: "border-purple-500 bg-purple-50"
    },
    {
      id: 4,
      title: "变身时刻 - 挤出",
      desc: "双螺杆挤出机在195-240℃下拉制1.75mm线材。",
      icon: <Settings className="w-8 h-8 text-emerald-600" />,
      color: "border-emerald-500 bg-emerald-50"
    }
  ];

  return (
    <section id={SectionId.PROCESS} className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">工艺流程图</h2>
          <p className="mt-4 text-xl text-stone-600">从垃圾回收桶到3D打印机的科学之旅</p>
        </div>

        <div className="relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-stone-300 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="group relative bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-md ${step.color.replace('bg-', 'bg-white text-')}`}>
                   <span className="font-bold text-lg">{step.id}</span>
                </div>
                
                <div className="mt-8 text-center">
                    <div className={`mx-auto w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${step.color}`}>
                        {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-stone-800 mb-2">{step.title}</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Specs Card */}
        <div className="mt-16 bg-stone-800 text-stone-200 rounded-2xl p-8 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-amber-500 rounded-full opacity-10 blur-3xl"></div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4">核心配方揭秘</h3>
                    <ul className="space-y-3">
                        <li className="flex items-start">
                            <span className="bg-amber-500/20 text-amber-400 p-1 rounded mr-3 text-xs font-mono">BASE</span>
                            <span>回收PLA/PETG + 过筛干咖啡渣</span>
                        </li>
                         <li className="flex items-start">
                            <span className="bg-blue-500/20 text-blue-400 p-1 rounded mr-3 text-xs font-mono">AGENT A</span>
                            <span>生物基环氧大豆油 (ESO) - 增韧</span>
                        </li>
                         <li className="flex items-start">
                            <span className="bg-emerald-500/20 text-emerald-400 p-1 rounded mr-3 text-xs font-mono">AGENT B</span>
                            <span>食品级柠檬酸 - 偶联剂</span>
                        </li>
                    </ul>
                </div>
                <div className="bg-stone-900/50 p-6 rounded-xl border border-stone-700">
                    <h4 className="font-semibold text-white mb-2">测试结果</h4>
                    <div className="flex justify-between items-center border-b border-stone-700 pb-2 mb-2">
                        <span>外观</span>
                        <span className="text-amber-400">岩石磨砂质感</span>
                    </div>
                     <div className="flex justify-between items-center border-b border-stone-700 pb-2 mb-2">
                        <span>气味</span>
                        <span className="text-amber-400">淡淡咖啡香</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span>韧性提升</span>
                        <span className="text-green-400 font-bold">+20%</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
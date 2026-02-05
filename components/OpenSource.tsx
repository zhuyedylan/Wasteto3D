import React, { useState } from 'react';
import { SectionId } from '../types';
import { Github, Download, GitBranch, Users, FileText, BookOpen, Code, Microscope, ScanLine, Settings2, FlaskConical, X, Award, Cpu, Globe, Activity, Layers } from 'lucide-react';

export const OpenSource: React.FC = () => {
  const [isContributorsOpen, setIsContributorsOpen] = useState(false);

  const manuals = [
    {
      title: "家庭塑料分选技术指南",
      desc: "PP/PE/PET/PLA 的密度分离法与燃烧鉴别图谱",
      icon: <ScanLine className="w-6 h-6 text-blue-500" />,
      tag: "Sorting Guide"
    },
    {
      title: "废旧塑料回收-3D打印工艺手册",
      desc: "针对不同回收基材的挤出温度、回抽速度与热床设置",
      icon: <Settings2 className="w-6 h-6 text-emerald-500" />,
      tag: "Printing Params"
    },
    {
      title: "生物填料与基体混合工艺",
      desc: "咖啡渣/茶渣/贝壳粉的目数控制与双螺杆混炼技巧",
      icon: <FlaskConical className="w-6 h-6 text-amber-500" />,
      tag: "Mixing Process"
    },
    {
      title: "废旧塑料回收-改性工艺研究",
      desc: "ESO增韧剂与偶联剂的化学反应机理与配方实验",
      icon: <Microscope className="w-6 h-6 text-purple-500" />,
      tag: "Modification"
    }
  ];

  const advancedProjects = [
    {
      title: "打印回收一体化桌面端机器",
      desc: "开源硬件方案：集破碎、烘干、挤出于一体的紧凑型桌面机。包含完整的 CAD 结构、BOM 清单及自研温控 PCB 固件。",
      icon: <Cpu className="w-7 h-7 text-indigo-400" />,
      status: "Alpha v0.8",
      features: ["自研单螺杆挤出", "实时线径检测", "PID 精准控温"]
    },
    {
      title: "分布式可视化塑料循环系统",
      desc: "软件平台：基于 IoT 的社区回收节点监测系统。通过可视化大屏实时追踪废弃塑料流向，自动计算减碳贡献值。",
      icon: <Globe className="w-7 h-7 text-cyan-400" />,
      status: "Beta v1.1",
      features: ["碳足迹追踪", "多节点数据同步", "可视化报表生成"]
    }
  ];

  const contributors = [
    { name: "朱可人", role: "Core Maintainer", initial: "Z", color: "bg-amber-600", desc: "Project Lead, Formulation Research" },
    { name: "何亦悠", role: "Core Maintainer", initial: "H", color: "bg-amber-600", desc: "Process Design, 3D Printing Tests" },
    { name: "王语宸", role: "Core Maintainer", initial: "W", color: "bg-amber-600", desc: "Data Analysis, Documentation" },
    { name: "郑纬颀", role: "Core Maintainer", initial: "Z", color: "bg-amber-600", desc: "Chemical Experiments, Lab Safety" },
    { name: "MakerDad_SH", role: "Community Dev", initial: "M", color: "bg-blue-600", desc: "Contributed PP Warping Solution" },
    { name: "3D_Geek_Tom", role: "Community Dev", initial: "T", color: "bg-slate-600", desc: "Optimized Retraction Settings" },
    { name: "TeaLover_021", role: "Researcher", initial: "L", color: "bg-emerald-600", desc: "Tea Grounds Feasibility Study" },
    { name: "BioMat_Lab", role: "Researcher", initial: "B", color: "bg-orange-600", desc: "PETG Drying Curve Data" },
  ];

  return (
    <section id={SectionId.OPEN_SOURCE} className="py-20 bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">开源共建计划</h2>
          <p className="mt-4 text-xl text-stone-400">基于 Gitee/GitHub 协议，建立完整的家庭微工厂技术体系</p>
        </div>

        <div className="bg-stone-800 rounded-2xl overflow-hidden shadow-2xl border border-stone-700">
            {/* Repo Header */}
            <div className="bg-stone-950 p-4 border-b border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-600 rounded-lg">
                        <FileText className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-mono font-bold text-white">hogwarts-girls/Wasteto3D</h3>
                        <p className="text-xs text-stone-500">Public Access • MIT License</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center px-3 py-1.5 bg-stone-800 border border-stone-600 rounded text-sm hover:bg-stone-700 transition-colors">
                        <Users className="w-4 h-4 mr-2" /> Watch 128
                    </button>
                     <button className="flex items-center px-3 py-1.5 bg-amber-700 border border-amber-600 text-white rounded text-sm hover:bg-amber-600 transition-colors">
                        <GitBranch className="w-4 h-4 mr-2" /> Fork 45
                    </button>
                </div>
            </div>

            <div className="p-8 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-12">
                    {/* Part 1: Manuals */}
                    <div>
                        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <BookOpen className="text-amber-500" size={20} />
                            技术报告与操作指南
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {manuals.map((manual, idx) => (
                               <div key={idx} className="flex items-start p-4 bg-stone-900/50 rounded-lg border border-stone-700 hover:border-amber-500/50 transition-colors cursor-pointer group">
                                    <div className="mt-1 mr-3 bg-stone-800 p-2 rounded-full group-hover:bg-stone-700 transition-colors">
                                        {manual.icon}
                                    </div>
                                    <div>
                                        <div className="font-medium text-stone-200 group-hover:text-amber-400 text-sm mb-1">{manual.title}</div>
                                        <div className="text-xs text-stone-500 leading-snug">{manual.desc}</div>
                                        <span className="inline-block mt-2 text-[10px] px-2 py-0.5 bg-stone-800 rounded text-stone-400 border border-stone-700">{manual.tag}</span>
                                    </div>
                               </div>
                            ))}
                        </div>
                    </div>

                    {/* Part 2: Advanced Projects (New Modules) */}
                    <div>
                        <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <Layers className="text-amber-500" size={20} />
                            核心工程与系统开源
                        </h4>
                        <div className="space-y-4">
                            {advancedProjects.map((proj, idx) => (
                                <div key={idx} className="bg-stone-900/40 border border-stone-700 rounded-xl p-6 hover:bg-stone-900/60 transition-all group">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-stone-800 rounded-xl group-hover:scale-110 transition-transform">
                                                {proj.icon}
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-white text-lg group-hover:text-amber-400 transition-colors">{proj.title}</h5>
                                                <span className="text-[10px] uppercase font-bold text-amber-600 bg-amber-600/10 px-2 py-0.5 rounded border border-amber-600/20">{proj.status}</span>
                                            </div>
                                        </div>
                                        <button className="flex items-center justify-center px-4 py-2 bg-stone-800 hover:bg-stone-700 border border-stone-600 rounded-lg text-xs font-bold transition-colors">
                                            <Code className="w-3.5 h-3.5 mr-2" /> 获取源码/图纸
                                        </button>
                                    </div>
                                    <p className="text-sm text-stone-400 mb-4 leading-relaxed">
                                        {proj.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {proj.features.map((feat, fIdx) => (
                                            <span key={fIdx} className="flex items-center text-[10px] text-stone-500 bg-stone-800/50 px-2 py-1 rounded">
                                                <Activity className="w-3 h-3 mr-1 text-emerald-500" /> {feat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                         <div className="text-sm text-stone-500">
                            最新更新: <span className="text-stone-300">v1.2.0 - 增加了 PLA/PBAT 共混改性章节</span>
                         </div>
                         <button className="flex items-center text-amber-500 hover:text-amber-400 text-sm font-medium transition-colors">
                            <Download className="w-4 h-4 mr-2" /> 下载技术全集 PDF
                         </button>
                    </div>
                </div>

                <div className="bg-stone-900 p-6 rounded-xl h-fit border border-stone-800 shadow-xl sticky top-24">
                    <h4 className="font-bold text-white mb-4">核心维护者</h4>
                    <div className="space-y-4">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-sm">HG</div>
                            <div>
                                <div className="text-sm font-bold text-white">Hogwarts Girls</div>
                                <div className="text-xs text-amber-500">Core Maintainer</div>
                            </div>
                        </div>
                        <div className="text-xs text-stone-500 pt-2 border-t border-stone-800">
                            Members:<br/>
                            朱可人, 何亦悠<br/>
                            王语宸, 郑纬颀<br/>
                            <span className="italic mt-1 block">SFLS Affiliated to SISU</span>
                        </div>
                    </div>
                    
                    <div className="mt-6 space-y-2">
                        <button 
                            onClick={() => setIsContributorsOpen(true)}
                            className="w-full py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded border border-stone-600 text-sm transition-colors"
                        >
                            查看贡献者列表
                        </button>
                        <a 
                            href="https://gitee.com/hogwarts-girls/wasteto3d"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2 bg-gradient-to-r from-amber-700 to-orange-700 hover:from-amber-600 hover:to-orange-600 text-white rounded shadow-lg text-sm transition-colors border border-transparent flex items-center justify-center font-bold"
                        >
                            <GitBranch className="w-4 h-4 mr-2" />
                            提交新的配方 PR
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Contributors Modal */}
      {isContributorsOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-stone-950 bg-opacity-80 transition-opacity" onClick={() => setIsContributorsOpen(false)}></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                
                <div className="inline-block align-bottom bg-stone-900 rounded-lg text-left overflow-hidden shadow-xl transform transition-all border border-stone-700 sm:my-8 sm:align-middle sm:max-w-lg w-full">
                    <div className="bg-stone-800 px-4 py-3 border-b border-stone-700 flex justify-between items-center">
                        <h3 className="text-lg leading-6 font-medium text-white flex items-center">
                            <Users className="mr-2 text-amber-500" size={20}/>
                            项目贡献者列表
                        </h3>
                        <button onClick={() => setIsContributorsOpen(false)} className="text-stone-400 hover:text-white">
                            <X size={20} />
                        </button>
                    </div>
                    <div className="px-6 py-4 max-h-[60vh] overflow-y-auto">
                        <div className="space-y-4">
                            {contributors.map((c, i) => (
                                <div key={i} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-stone-800 transition-colors border border-transparent hover:border-stone-700">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${c.color} flex-shrink-0`}>
                                        {c.initial}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-sm font-bold text-white">{c.name}</h4>
                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-800 text-stone-400 border border-stone-700">{c.role}</span>
                                        </div>
                                        <p className="text-xs text-stone-400 mt-1">{c.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 p-4 bg-stone-800/50 rounded-lg border border-stone-700 text-center">
                            <Award className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                            <p className="text-xs text-stone-400">
                                感谢所有为 WasteTo3D 项目提供代码、配方和实验数据的贡献者。你们的每一条 PR 都在让地球变得更绿色。
                            </p>
                        </div>
                    </div>
                     <div className="bg-stone-800 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-stone-700">
                        <a 
                            href="https://gitee.com/hogwarts-girls/wasteto3d/contributors" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-amber-600 text-base font-medium text-white hover:bg-amber-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm"
                        >
                            查看全部 (Gitee)
                        </a>
                        <button 
                            type="button" 
                            className="mt-3 w-full inline-flex justify-center rounded-md border border-stone-600 shadow-sm px-4 py-2 bg-stone-700 text-base font-medium text-stone-300 hover:text-white hover:bg-stone-600 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                            onClick={() => setIsContributorsOpen(false)}
                        >
                            关闭
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </section>
  );
};
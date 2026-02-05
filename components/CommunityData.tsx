import React, { useState } from 'react';
import { SectionId } from '../types';
import { User, FlaskConical, Thermometer, AlertCircle, CheckCircle2, Star, Settings, FileSpreadsheet, X, FileText, Calendar, Microscope, Send, Info } from 'lucide-react';

// Define categories for the data wall
type ExperimentCategory = 'printing' | 'mixing' | 'modification';

interface ReportDetails {
  objective: string;
  materials: string[];
  methodology: string[];
  dataParams: { label: string; value: string }[];
  observation: string;
  conclusion: string;
}

interface RecipeData {
  id: number;
  category: ExperimentCategory;
  user: string;
  avatarColor: string;
  title: string;
  baseMaterial: string;
  param1: string;
  param1Label: string;
  param2: string;
  param2Label: string;
  result: 'success' | 'warning' | 'fail';
  rating: number;
  comment: string;
  date: string;
  fullReport: ReportDetails; // Added detailed report data
}

const communityRecipes: RecipeData[] = [
  // 1. 打印工艺参数实验 (Printing Parameters)
  {
    id: 1,
    category: 'printing',
    user: "MakerDad_SH",
    avatarColor: "bg-blue-600",
    title: "PP回收料翘边问题研究",
    baseMaterial: "外卖餐盒 (PP)",
    param1Label: "喷头温度",
    param1: "230℃",
    param2Label: "热床/腔温",
    param2: "90℃ / 无保温",
    result: "warning",
    rating: 3,
    comment: "PP收缩率太大了，打印大模型时严重翘边。尝试了PVP胶棒和洞洞板，效果有限。建议配合封闭恒温箱打印。",
    date: "2023-11-02",
    fullReport: {
      objective: "探究低成本外卖餐盒（PP材质）回收料在开放式FDM打印机上的成型可行性。",
      materials: ["清洗后的透明PP餐盒碎片", "自制单螺杆挤出机", "Ender-3 V2 打印机 (未封箱)"],
      methodology: [
        "1. 将餐盒碎片在230℃下挤出为1.75mm线材，冷却水温40℃。",
        "2. 切片设置：底层流量110%，首层速度15mm/s，开启裙边(Brim) 8mm。",
        "3. 对比测试：PEI弹簧钢板 vs 洞洞板 + 固体胶。"
      ],
      dataParams: [
        { label: "喷嘴温度", value: "230℃" },
        { label: "热床温度", value: "90℃" },
        { label: "翘曲发生高度", value: "Z > 15mm" },
        { label: "层间粘合力", value: "中等" }
      ],
      observation: "在前10层打印正常。当模型高度超过15mm时，四周角落开始剧烈收缩并脱离热床。使用洞洞板虽然增加了首层附着力，但导致模型底部产生白色应力痕，甚至拉坏了底板。",
      conclusion: "单纯依靠底板粘性无法克服PP材料巨大的结晶收缩。必须使用具备主动加热腔体（60℃+）的打印机，或者在配方中添加POE弹性体进行增韧改性以降低收缩率。"
    }
  },
  {
    id: 2,
    category: 'printing',
    user: "3D_Geek_Tom",
    avatarColor: "bg-slate-600",
    title: "咖啡渣线材的回抽测试",
    baseMaterial: "自制咖啡线材 v1.2",
    param1Label: "回抽距离",
    param1: "4.5mm",
    param2Label: "打印速度",
    param2: "40mm/s",
    result: "success",
    rating: 5,
    comment: "由于加入了咖啡渣，流动性变差，必须降低打印速度。回抽距离设置过大容易在喉管处断裂，4.5mm是甜点值。",
    date: "2024-01-15",
    fullReport: {
      objective: "寻找含15%咖啡渣的PLA复合线材的最佳回抽参数，解决拉丝(Stringing)问题而不堵头。",
      materials: ["Hogwarts Lab v1.2 线材 (PLA+15%咖啡渣)", "Bambu Lab P1P"],
      methodology: [
        "1. 打印标准回抽测试塔 (Retraction Tower)。",
        "2. 设定回抽距离从 1mm 递增至 6mm。",
        "3. 设定回抽速度固定为 40mm/s。",
        "4. 观察拉丝情况及喉管是否有异响。"
      ],
      dataParams: [
        { label: "最佳距离", value: "4.5mm" },
        { label: "回抽速度", value: "40mm/s" },
        { label: "擦拭动作", value: "开启" },
        { label: "行进速度", value: "200mm/s" }
      ],
      observation: "1-3mm区间拉丝严重，呈现树枝状。5mm以上时，挤出机齿轮出现打滑声，且打印件表面出现缺料（Underextrusion），说明回抽过长导致熔体在喉管冷端凝固断裂。4.5mm处表现最平衡。",
      conclusion: "生物填料会增加熔体粘度并降低材料的内聚力。相比纯PLA，咖啡渣线材不能使用太激进的回抽设置。建议降低外壁打印速度至40mm/s以保证表面质量。"
    }
  },

  // 2. 混合工艺实验 (Mixing Process)
  {
    id: 3,
    category: 'mixing',
    user: "TeaLover_021",
    avatarColor: "bg-emerald-600",
    title: "茶渣目数对表面质量影响",
    baseMaterial: "喜茶PLA吸管",
    param1Label: "填料目数",
    param1: "过80目筛",
    param2Label: "混合比例",
    param2: "PLA 80 : 茶 20",
    result: "success",
    rating: 5,
    comment: "非常惊喜！比咖啡渣的味道更清淡。实验发现如果不进行球磨过筛，大颗粒茶渣会直接堵塞0.4mm喷头。",
    date: "2023-10-15",
    fullReport: {
      objective: "验证废弃乌龙茶渣作为3D打印填料的可行性，并确定最佳粒径。",
      materials: ["废弃PLA吸管", "晒干乌龙茶渣", "家用粉碎机", "标准分样筛"],
      methodology: [
        "1. 茶渣清洗并在80℃烘箱干燥12小时。",
        "2. 粉碎后分为三组：A组(未过筛), B组(过40目), C组(过80目)。",
        "3. 与PLA按20:80比例混合挤出，观察线径波动。"
      ],
      dataParams: [
        { label: "干燥后含水率", value: "<0.2%" },
        { label: "C组平均粒径", value: "178μm" },
        { label: "线径公差", value: "±0.05mm" }
      ],
      observation: "A组在挤出不到1米时即堵塞喷嘴。B组线材表面粗糙，类似砂纸，打印时容易磨损黄铜喷头。C组（80目）表面呈现细腻的磨砂亚光质感，且散发淡淡茶香，颜色为独特的浅赫色。",
      conclusion: "植物纤维填料的粒径控制是关键。对于0.4mm喷头，填料粒径应控制在0.2mm以下（即80目以上）。建议使用硬化钢喷头打印此类复合材料。"
    }
  },
  {
    id: 4,
    category: 'mixing',
    user: "BioMat_Lab",
    avatarColor: "bg-orange-600",
    title: "不同干燥时间对气泡的影响",
    baseMaterial: "回收 PETG",
    param1Label: "烘干条件",
    param1: "65℃ / 4小时",
    param2Label: "含水率",
    param2: ">0.5% (失败)",
    result: "fail",
    rating: 2,
    comment: "混合前烘干不足，导致挤出时产生大量微小气泡，线材直径极不稳定。PETG对水分极其敏感，建议烘干8小时以上。",
    date: "2023-12-10",
    fullReport: {
      objective: "量化回收PETG基材的吸水率对挤出线材质量的影响。",
      materials: ["废弃透明饮料杯 (PETG)", "电子防潮箱", "鼓风干燥箱"],
      methodology: [
        "1. 收集清洗后的PETG碎片，在自然环境放置3天。",
        "2. 设置对照组：组1(不烘干), 组2(65℃ 4h), 组3(65℃ 8h), 组4(65℃ 12h)。",
        "3. 挤出后观察线材横截面气孔情况。"
      ],
      dataParams: [
        { label: "挤出温度", value: "240℃" },
        { label: "组2含水率", value: "0.55%" },
        { label: "组3含水率", value: "0.08%" },
        { label: "合格标准", value: "<0.1%" }
      ],
      observation: "组1和组2挤出时伴有'噼啪'爆裂声，线材内部充满微孔，直径在1.5-1.9mm剧烈波动，完全无法打印。组3表面光滑透明。组4与组3无明显差异。",
      conclusion: "PETG发生水解反应的门槛很低。仅仅4小时的烘干对于回收料（通常表面积大，吸水多）是远远不够的。必须保证至少8小时的65℃热风干燥，或使用真空干燥箱。"
    }
  },

  // 3. 改性工艺实验 (Modification)
  {
    id: 5,
    category: 'modification',
    user: "Hogwarts_Beta",
    avatarColor: "bg-amber-600",
    title: "ESO增韧剂添加量梯度测试",
    baseMaterial: "PLA + 咖啡渣",
    param1Label: "改性剂",
    param1: "环氧大豆油 (ESO)",
    param2Label: "添加比例",
    param2: "5 wt%",
    result: "success",
    rating: 4,
    comment: "添加5%的ESO显著改善了咖啡渣PLA变脆的问题，线材柔韧性提升，可以打结而不断裂。但超过8%会导致出油。",
    date: "2023-12-05",
    fullReport: {
      objective: "通过添加生物基增韧剂ESO，改善高填充量(20%)咖啡渣PLA复合材料的脆性。",
      materials: ["PLA颗粒", "咖啡渣(20%)", "环氧大豆油(ESO)", "过氧化二异丙苯(DCP,引发剂)"],
      methodology: [
        "1. 预混：将ESO喷洒在PLA颗粒表面，混合均匀。",
        "2. 梯度实验：设置ESO含量为 1%, 3%, 5%, 8%, 10%。",
        "3. 挤出后进行简单的180度弯曲测试和拉伸测试。"
      ],
      dataParams: [
        { label: "断裂伸长率(0%)", value: "4.2%" },
        { label: "断裂伸长率(5%)", value: "18.5%" },
        { label: "拉伸强度", value: "略有下降" },
        { label: "表面状态", value: "8%时油腻" }
      ],
      observation: "纯咖啡渣PLA非常脆，一折即断。随着ESO增加，材料韧性明显变好。在5%添加量时，线材可以绕手指一圈不折断。但当添加到8%和10%时，挤出机出口有明显油状物析出，导致打印打滑。",
      conclusion: "ESO起到了增塑剂和相容剂的双重作用。5 wt%是最佳平衡点，既大大提高了柔韧性，又没有造成严重的相分离和渗出问题。"
    }
  },
  {
    id: 6,
    category: 'modification',
    user: "Chem_Student_X",
    avatarColor: "bg-purple-600",
    title: "碳酸钙与柠檬酸的偶联反应",
    baseMaterial: "矿泉水瓶 (PET)",
    param1Label: "偶联剂",
    param1: "柠檬酸",
    param2Label: "反应温度",
    param2: "255℃",
    result: "fail",
    rating: 1,
    comment: "PET熔点太高(250+)，导致柠檬酸在该温度下迅速分解碳化，线材变黑且力学性能极差。高温材料不建议用柠檬酸改性。",
    date: "2023-11-20",
    fullReport: {
      objective: "尝试使用廉价的食品级柠檬酸作为偶联剂，改善无机填料(CaCO3)在PET基体中的分散性。",
      materials: ["回收PET瓶片", "800目重质碳酸钙", "无水柠檬酸"],
      methodology: [
        "1. 混合PET与5% CaCO3，加入1%柠檬酸。",
        "2. 挤出机各区温度设定：240℃, 255℃, 255℃, 250℃。",
        "3. 观察挤出过程中的颜色变化和烟雾情况。"
      ],
      dataParams: [
        { label: "设定温度", value: "255℃" },
        { label: "柠檬酸分解温度", value: "~175℃" },
        { label: "产物颜色", value: "深焦黑" }
      ],
      observation: "刚加热到200℃左右，进料口就冒出大量刺激性白烟。挤出的料条呈现焦黑色，且充满气泡，轻轻一捏就粉碎。这是因为柠檬酸在175℃以上会脱水分解生成乌头酸等物质，且释放气体，在PET的加工温度(250℃+)下已完全碳化。",
      conclusion: "严重的选材错误。柠檬酸仅适用于加工温度较低的聚合物（如PBAT、PCL）。对于PET/PA等工程塑料，应使用耐高温的硅烷偶联剂（如KH550）或钛酸酯偶联剂。"
    }
  }
];

export const CommunityData: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ExperimentCategory>('printing');
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeData | null>(null);
  
  // Submit Modal State
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const filteredRecipes = communityRecipes.filter(r => r.category === activeCategory);

  const tabs = [
    { id: 'printing', label: '打印工艺参数实验', icon: <Settings size={18} /> },
    { id: 'mixing', label: '混合工艺实验', icon: <FileSpreadsheet size={18} /> },
    { id: 'modification', label: '改性工艺实验', icon: <FlaskConical size={18} /> },
  ];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setTimeout(() => {
        setSubmitSuccess(true);
    }, 800);
  };

  const resetSubmitModal = () => {
      setIsSubmitOpen(false);
      setTimeout(() => setSubmitSuccess(false), 300); // Wait for transition
  };

  return (
    <section id={SectionId.COMMUNITY} className="py-20 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-4 uppercase tracking-wide">
            Community Lab
          </div>
          <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">社区实验数据墙</h2>
          <p className="mt-4 text-xl text-stone-600">
            来自开源社区的真实反馈 —— 多维度的实验记录与避坑指南。
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as ExperimentCategory)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === tab.id
                  ? 'bg-amber-600 text-white shadow-lg scale-105'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
          {filteredRecipes.map((recipe) => (
            <div key={recipe.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-stone-200 overflow-hidden group flex flex-col">
              {/* Card Header */}
              <div className="p-6 border-b border-stone-100 flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${recipe.avatarColor}`}>
                    {recipe.user.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800 text-sm">{recipe.user}</h4>
                    <span className="text-xs text-stone-400">{recipe.date}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1
                  ${recipe.result === 'success' ? 'bg-green-100 text-green-700' : 
                    recipe.result === 'warning' ? 'bg-amber-100 text-amber-700' : 
                    'bg-red-100 text-red-700'}`}>
                  {recipe.result === 'success' && <CheckCircle2 size={14} />}
                  {recipe.result === 'warning' && <AlertCircle size={14} />}
                  {recipe.result === 'fail' && <AlertCircle size={14} />}
                  {recipe.result === 'success' ? '实验成功' : recipe.result === 'warning' ? '部分缺陷' : '实验失败'}
                </div>
              </div>

              {/* Recipe Details */}
              <div className="p-6 flex-grow">
                <h3 className="font-bold text-lg text-stone-800 mb-4 line-clamp-1">{recipe.title}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-stone-50 p-3 rounded-lg col-span-2">
                    <span className="text-xs text-stone-500 block mb-1">基体材料 (Matrix)</span>
                    <span className="font-semibold text-stone-800 text-sm">{recipe.baseMaterial}</span>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-lg">
                    <span className="text-xs text-stone-500 block mb-1">{recipe.param1Label}</span>
                    <span className="font-semibold text-stone-800 text-sm">{recipe.param1}</span>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-lg">
                    <span className="text-xs text-stone-500 block mb-1">{recipe.param2Label}</span>
                    <span className="font-semibold text-stone-800 text-sm">{recipe.param2}</span>
                  </div>
                </div>

                <div className="relative">
                  <p className="text-stone-600 text-sm italic leading-relaxed pl-4 border-l-2 border-stone-200 line-clamp-3">
                    "{recipe.comment}"
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex justify-between items-center mt-auto">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill={i < recipe.rating ? "currentColor" : "none"} 
                      className={i < recipe.rating ? "text-amber-400" : "text-stone-300"}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setSelectedRecipe(recipe)}
                  className="text-xs font-medium text-stone-500 hover:text-amber-600 transition-colors flex items-center"
                >
                  <FileText size={14} className="mr-1" />
                  查看详细实验报告
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
           <button 
                onClick={() => setIsSubmitOpen(true)}
                className="inline-flex items-center px-6 py-3 border border-stone-300 shadow-sm text-base font-medium rounded-md text-stone-700 bg-white hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
           >
              <User className="-ml-1 mr-3 h-5 w-5 text-stone-400" aria-hidden="true" />
              提交我的实验数据
            </button>
            <p className="mt-3 text-xs text-stone-400">需通过 Pull Request 提交至 Gitee/GitHub 仓库</p>
        </div>
      </div>

      {/* Modal for Detailed Report View */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div className="fixed inset-0 bg-stone-900 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setSelectedRecipe(null)}></div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            {/* Modal Panel */}
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl w-full">
              <div className="bg-stone-50 px-4 py-3 border-b border-stone-200 flex justify-between items-center">
                <div className="flex items-center gap-2 text-stone-700">
                    <FileSpreadsheet size={18} />
                    <span className="font-bold text-sm uppercase tracking-wider">Lab Report #{selectedRecipe.id.toString().padStart(4, '0')}</span>
                </div>
                <button 
                  onClick={() => setSelectedRecipe(null)}
                  className="text-stone-400 hover:text-stone-600 transition-colors rounded-full p-1 hover:bg-stone-200"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="px-6 py-6 max-h-[70vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-stone-900 mb-1">{selectedRecipe.title}</h3>
                        <div className="flex items-center gap-2 text-xs text-stone-500">
                            <User size={12} /> {selectedRecipe.user}
                            <span className="mx-1">•</span>
                            <Calendar size={12} /> {selectedRecipe.date}
                        </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold 
                      ${selectedRecipe.result === 'success' ? 'bg-green-100 text-green-700' : 
                        selectedRecipe.result === 'warning' ? 'bg-amber-100 text-amber-700' : 
                        'bg-red-100 text-red-700'}`}>
                        {selectedRecipe.result === 'success' ? 'SUCCESS' : selectedRecipe.result === 'warning' ? 'WARNING' : 'FAILURE'}
                    </div>
                </div>

                <div className="space-y-6">
                    <section>
                        <h4 className="flex items-center text-sm font-bold text-stone-900 uppercase tracking-wide mb-2">
                            <Microscope size={16} className="mr-2 text-amber-600" />
                            实验目的 (Objective)
                        </h4>
                        <p className="text-stone-600 text-sm leading-relaxed bg-stone-50 p-3 rounded-md border border-stone-100">
                            {selectedRecipe.fullReport.objective}
                        </p>
                    </section>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <section>
                            <h4 className="flex items-center text-sm font-bold text-stone-900 uppercase tracking-wide mb-2">
                                <FlaskConical size={16} className="mr-2 text-blue-600" />
                                实验材料 (Materials)
                            </h4>
                            <ul className="list-disc list-inside text-sm text-stone-600 space-y-1">
                                {selectedRecipe.fullReport.materials.map((m, i) => (
                                    <li key={i}>{m}</li>
                                ))}
                            </ul>
                        </section>
                         <section>
                            <h4 className="flex items-center text-sm font-bold text-stone-900 uppercase tracking-wide mb-2">
                                <FileText size={16} className="mr-2 text-emerald-600" />
                                关键数据 (Data)
                            </h4>
                            <div className="bg-stone-50 rounded-md border border-stone-100 p-2">
                                {selectedRecipe.fullReport.dataParams.map((d, i) => (
                                    <div key={i} className="flex justify-between text-sm py-1 border-b border-stone-200 last:border-0">
                                        <span className="text-stone-500">{d.label}</span>
                                        <span className="font-mono font-medium text-stone-800">{d.value}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <section>
                        <h4 className="flex items-center text-sm font-bold text-stone-900 uppercase tracking-wide mb-2">
                            <Settings size={16} className="mr-2 text-purple-600" />
                            实验步骤 (Methodology)
                        </h4>
                        <div className="text-sm text-stone-600 space-y-2">
                             {selectedRecipe.fullReport.methodology.map((step, i) => (
                                <p key={i}>{step}</p>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h4 className="flex items-center text-sm font-bold text-stone-900 uppercase tracking-wide mb-2">
                             <CheckCircle2 size={16} className="mr-2 text-stone-600" />
                            观察与结论 (Conclusion)
                        </h4>
                         <div className="text-sm text-stone-600 space-y-3">
                            <p><strong className="text-stone-800">现象观察：</strong>{selectedRecipe.fullReport.observation}</p>
                            <p className="bg-amber-50 p-3 rounded border-l-2 border-amber-400">
                                <strong className="text-amber-800">最终结论：</strong>{selectedRecipe.fullReport.conclusion}
                            </p>
                        </div>
                    </section>
                </div>
              </div>
              
              <div className="bg-stone-50 px-4 py-3 border-t border-stone-200 flex justify-end gap-3">
                  <button 
                    onClick={() => setSelectedRecipe(null)}
                    className="px-4 py-2 border border-stone-300 rounded-md text-sm font-medium text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    关闭
                  </button>
                  <button className="px-4 py-2 bg-stone-800 text-white rounded-md text-sm font-medium hover:bg-stone-700 transition-colors">
                    下载完整 PDF
                  </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Submission Form */}
      {isSubmitOpen && (
        <div className="fixed inset-0 z-[70] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-stone-900 bg-opacity-80 transition-opacity" onClick={resetSubmitModal}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl w-full">
               {!submitSuccess ? (
                <form onSubmit={handleCreateSubmit}>
                    <div className="bg-amber-600 px-4 py-3 border-b border-amber-700 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-white">
                            <FlaskConical size={20} />
                            <span className="font-bold text-base">提交新实验报告</span>
                        </div>
                        <button type="button" onClick={resetSubmitModal} className="text-amber-200 hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    <div className="px-6 py-6 max-h-[70vh] overflow-y-auto bg-stone-50">
                        <div className="space-y-6">
                            {/* Basic Info */}
                            <div className="bg-white p-4 rounded-lg border border-stone-200 shadow-sm">
                                <h4 className="text-sm font-bold text-stone-800 mb-4 border-b border-stone-100 pb-2">基础信息 (Basic Info)</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-xs font-medium text-stone-500 mb-1">实验标题</label>
                                        <input type="text" required className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="例如：咖啡渣PETG共混拉伸测试" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">实验员昵称</label>
                                        <input type="text" required className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="你的名字" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">实验分类</label>
                                        <select className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500">
                                            <option value="printing">打印工艺参数</option>
                                            <option value="mixing">混合工艺</option>
                                            <option value="modification">改性工艺</option>
                                        </select>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-medium text-stone-500 mb-1">基体材料</label>
                                        <input type="text" required className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="例如：回收外卖盒 PP" />
                                    </div>
                                </div>
                            </div>

                            {/* Parameters & Result */}
                            <div className="bg-white p-4 rounded-lg border border-stone-200 shadow-sm">
                                <h4 className="text-sm font-bold text-stone-800 mb-4 border-b border-stone-100 pb-2">关键参数与结果 (Parameters & Result)</h4>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">参数1名称</label>
                                        <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm" placeholder="例如：喷嘴温度" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">参数1数值</label>
                                        <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm" placeholder="例如：210℃" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">参数2名称</label>
                                        <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm" placeholder="例如：回抽速度" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">参数2数值</label>
                                        <input type="text" className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm" placeholder="例如：40mm/s" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">实验结果</label>
                                        <select className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500">
                                            <option value="success">✅ 成功</option>
                                            <option value="warning">⚠️ 部分缺陷</option>
                                            <option value="fail">❌ 失败</option>
                                        </select>
                                    </div>
                                     <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">自评星级 (1-5)</label>
                                        <input type="number" min="1" max="5" defaultValue="3" className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm" />
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <label className="block text-xs font-medium text-stone-500 mb-1">简短评语 (一句话总结)</label>
                                    <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-20 resize-none" placeholder="总结这次实验的关键发现..."></textarea>
                                </div>
                            </div>

                            {/* Detail Report Fields */}
                            <div className="bg-white p-4 rounded-lg border border-stone-200 shadow-sm">
                                <h4 className="text-sm font-bold text-stone-800 mb-4 border-b border-stone-100 pb-2">详细实验报告 (Detail Report)</h4>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">实验目的 (Objective)</label>
                                        <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-20" placeholder="本次实验主要为了探究..."></textarea>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-stone-500 mb-1">实验材料清单 (Materials)</label>
                                            <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-32 font-mono text-xs" placeholder="一行一个材料，例如：&#10;- 清洗后的PP&#10;- 2000目滑石粉"></textarea>
                                        </div>
                                        <div>
                                             <label className="block text-xs font-medium text-stone-500 mb-1">关键数据记录 (Data Params)</label>
                                            <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-32 font-mono text-xs" placeholder="一行一对数据，格式为 标签:数值&#10;例如：&#10;拉伸强度: 25MPa&#10;含水率: 0.1%"></textarea>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">实验步骤 (Methodology)</label>
                                        <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-32" placeholder="一行一个步骤..."></textarea>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">现象观察 (Observation)</label>
                                        <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-24" placeholder="实验过程中观察到了什么现象..."></textarea>
                                    </div>

                                     <div>
                                        <label className="block text-xs font-medium text-stone-500 mb-1">最终结论 (Conclusion)</label>
                                        <textarea className="w-full px-3 py-2 border border-stone-300 rounded-md text-sm h-24" placeholder="得出了什么结论..."></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="px-4 py-3 bg-stone-100 border-t border-stone-200 flex justify-end gap-3">
                         <button type="button" onClick={resetSubmitModal} className="px-4 py-2 border border-stone-300 rounded-md text-sm font-medium text-stone-700 hover:bg-white transition-colors">
                            取消
                        </button>
                        <button type="submit" className="px-6 py-2 bg-amber-600 text-white rounded-md text-sm font-bold hover:bg-amber-700 transition-colors flex items-center shadow-sm">
                            <Send size={16} className="mr-2" /> 提交审核
                        </button>
                    </div>
                </form>
               ) : (
                <div className="p-12 flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 size={40} className="text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-stone-800 mb-2">提交成功！</h3>
                    <p className="text-stone-500 max-w-md mb-8">
                        您的实验报告已进入审核队列，审核通过后将展示在社区数据墙上。感谢您为开源社区做出的贡献！
                    </p>
                    <button onClick={resetSubmitModal} className="px-6 py-2 bg-stone-800 text-white rounded-md text-sm font-medium hover:bg-stone-700 transition-colors">
                        返回首页
                    </button>
                </div>
               )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
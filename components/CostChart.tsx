import React from 'react';
import { SectionId } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: '市售特殊纹理线材', cost: 200, color: '#9ca3af' }, // gray-400
  { name: '自制咖啡渣线材', cost: 66, color: '#d97706' }, // amber-600
];

export const CostChart: React.FC = () => {
  return (
    <section id={SectionId.DATA} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-stone-900 mb-6">可观的经济效益</h2>
            <p className="text-lg text-stone-600 mb-8">
              我们在淘宝上调研发现，带有特殊纹理（如木质、岩石感）的3D打印线材价格昂贵。
              通过回收废弃物并建立家庭微工厂，我们将成本降低了约 <strong>67%</strong>。
            </p>
            
            <div className="bg-amber-50 border-l-4 border-amber-600 p-4 mb-6">
              <p className="text-amber-800 font-medium">
                "既省钱又环保，让干湿垃圾在我们的实验室里实现循环利用。"
              </p>
            </div>

            <h3 className="text-xl font-bold text-stone-800 mb-4">应用场景</h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-stone-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl mb-1">☕</span>
                    <span className="text-sm font-semibold">咖啡杯垫</span>
                </div>
                 <div className="bg-stone-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl mb-1">🐟</span>
                    <span className="text-sm font-semibold">微塑料过滤器</span>
                </div>
                 <div className="bg-stone-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl mb-1">📦</span>
                    <span className="text-sm font-semibold">收纳盒</span>
                </div>
                 <div className="bg-stone-100 p-4 rounded-lg text-center">
                    <span className="block text-2xl mb-1">🌳</span>
                    <span className="text-sm font-semibold">植物标识牌</span>
                </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-200 h-[400px]">
            <h3 className="text-center font-bold text-stone-500 mb-4">材料成本对比 (元/kg)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fill: '#44403c'}} axisLine={false} tickLine={false} />
                <YAxis unit="¥" tick={{fill: '#44403c'}} axisLine={false} tickLine={false} />
                <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Bar dataKey="cost" radius={[8, 8, 0, 0]} barSize={60}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
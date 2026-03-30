import type { Product } from '../types';

const StatCard = ({
  label, value, unit, colorClass, iconPath,
}: {
  label: string; value: string | number; unit: string;
  colorClass: string; iconPath: string;
}) => (
  <div className={`relative overflow-hidden rounded-2xl p-6 ${colorClass}`}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium opacity-70 tracking-wide">{label}</p>
        <p className="mt-2 text-4xl font-black tracking-tight">
          {value}
          <span className="ml-1 text-lg font-semibold opacity-60">{unit}</span>
        </p>
      </div>
      <div className="opacity-20">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={iconPath} />
        </svg>
      </div>
    </div>
    {/* Decorative circle */}
    <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-10 bg-current" />
  </div>
);

export default function Dashboard({ products }: { products: Product[] }) {
  const totalItems = products.length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Inventory Overview
        </h1>
        <p className="mt-1 text-slate-500 text-sm">ภาพรวมสต๊อกสินค้าของคุณในปัจจุบัน</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          label="สินค้าทั้งหมด"
          value={totalItems}
          unit="ชนิด"
          colorClass="bg-blue-600 text-white"
          iconPath="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
        <StatCard
          label="มูลค่าสต๊อกรวม"
          value={totalValue.toLocaleString()}
          unit="฿"
          colorClass="bg-emerald-600 text-white"
          iconPath="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
        <StatCard
          label="สินค้าของหมด"
          value={outOfStock}
          unit="รายการ"
          colorClass="bg-rose-500 text-white"
          iconPath="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </div>

      {/* Empty state */}
      {products.length === 0 && (
        <div className="mt-8 flex flex-col items-center justify-center py-20 border-2 border-dashed border-slate-200 rounded-2xl text-center">
          <svg className="w-12 h-12 text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <p className="text-slate-400 font-medium">ยังไม่มีสินค้าในระบบ</p>
          <p className="text-slate-300 text-sm mt-1">ไปที่ Manage Products เพื่อเพิ่มสินค้าแรก</p>
        </div>
      )}

      {/* Product list preview */}
      {products.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-4">รายการสินค้าล่าสุด</h2>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-3 text-slate-500 font-semibold">ชื่อสินค้า</th>
                  <th className="text-right px-5 py-3 text-slate-500 font-semibold">ราคา</th>
                  <th className="text-right px-5 py-3 text-slate-500 font-semibold">คงเหลือ</th>
                  <th className="text-right px-5 py-3 text-slate-500 font-semibold">มูลค่า</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.id} className={`border-b border-slate-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                    <td className="px-5 py-3 font-medium text-slate-800">{p.name}</td>
                    <td className="px-5 py-3 text-right text-slate-600">{p.price.toLocaleString()} ฿</td>
                    <td className="px-5 py-3 text-right">
                      {p.quantity === 0
                        ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-600">หมด</span>
                        : <span className="text-slate-700">{p.quantity}</span>
                      }
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-slate-800">
                      {(p.price * p.quantity).toLocaleString()} ฿
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  addProduct: (name: string, price: number, qty: number) => void;
  updateQuantity: (id: number, amount: number) => void;
  deleteProduct: (id: number) => void;
}

export default function ProductPage({ products, addProduct, updateQuantity, deleteProduct }: Props) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && price && qty) {
      addProduct(name, Number(price), Number(qty));
      setName(''); setPrice(''); setQty('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Manage Products</h1>
        <p className="mt-1 text-slate-500 text-sm">เพิ่ม ลด และจัดการสินค้าในคลัง</p>
      </div>

      {/* Add product form */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <h2 className="text-base font-bold text-slate-800 mb-5 flex items-center gap-2">
          <span className="w-6 h-6 bg-blue-600 text-white rounded-md flex items-center justify-center text-xs font-black">+</span>
          เพิ่มสินค้าใหม่
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">ชื่อสินค้า</label>
            <input
              type="text" value={name} onChange={e => setName(e.target.value)} required
              placeholder="เช่น สมาร์ทโฟน X"
              className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm text-slate-800 bg-slate-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">ราคา (฿)</label>
            <input
              type="number" value={price} onChange={e => setPrice(e.target.value)} required
              placeholder="0" min="0"
              className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm text-slate-800 bg-slate-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">จำนวน</label>
            <input
              type="number" value={qty} onChange={e => setQty(e.target.value)} required
              placeholder="0" min="0"
              className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm text-slate-800 bg-slate-50 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
          </div>
          <div className="md:col-span-4 flex justify-end pt-1">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-7 py-2.5 rounded-xl font-semibold text-sm transition shadow-sm shadow-blue-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              เพิ่มสินค้า
            </button>
          </div>
        </form>
      </div>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อสินค้า..."
          className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-sm bg-white text-slate-800 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition shadow-sm"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Product count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          แสดง <span className="font-semibold text-slate-700">{filteredProducts.length}</span> รายการ
          {search && <span className="ml-1">สำหรับ "<span className="text-blue-600">{search}</span>"</span>}
        </p>
      </div>

      {/* Product grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredProducts.map(p => (
            <div
              key={p.id}
              className={`rounded-2xl border p-5 transition-all hover:shadow-md ${
                p.quantity === 0
                  ? 'bg-rose-50 border-rose-200'
                  : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              {/* Card header */}
              <div className="flex justify-between items-start gap-2 mb-3">
                <h3 className="font-bold text-slate-900 leading-tight">{p.name}</h3>
                {p.quantity === 0 && (
                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider bg-rose-500 text-white px-2 py-0.5 rounded-full">
                    หมด
                  </span>
                )}
              </div>

              {/* Price & quantity */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-black text-blue-600">
                  {p.price.toLocaleString()}
                  <span className="text-sm font-semibold text-blue-400 ml-1">฿</span>
                </span>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  p.quantity === 0 ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'
                }`}>
                  คงเหลือ {p.quantity}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => updateQuantity(p.id, -1)}
                  disabled={p.quantity === 0}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition font-bold text-lg"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-bold text-slate-800">{p.quantity}</span>
                <button
                  onClick={() => updateQuantity(p.id, 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100 transition font-bold text-lg"
                >
                  +
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-rose-500 transition px-2 py-1 rounded-lg hover:bg-rose-50"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-slate-200 rounded-2xl text-center">
          <svg className="w-10 h-10 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-slate-400 font-medium">
            {search ? `ไม่พบสินค้าที่ชื่อ "${search}"` : 'ยังไม่มีสินค้าในระบบ'}
          </p>
        </div>
      )}
    </div>
  );
}
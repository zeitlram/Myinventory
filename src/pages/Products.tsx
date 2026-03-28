import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  products: Product[];
  addProduct: (p: Omit<Product, 'id'>) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

export default function Products({ products, addProduct, updateQuantity, deleteProduct }: Props) {
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', price: '', quantity: '' });

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      {/* ส่วนฟอร์มเพิ่มสินค้า */}
      <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="text-lg font-bold mb-6">เพิ่มรายการสินค้า</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="text" placeholder="ชื่อสินค้า" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 ring-blue-100 transition-all" />
          <input type="number" placeholder="ราคา" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 ring-blue-100 transition-all" />
          <input type="number" placeholder="จำนวน" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 ring-blue-100 transition-all" />
        </div>
        <button onClick={() => addProduct({name: form.name, price: Number(form.price), quantity: Number(form.quantity)})} className="mt-6 w-full bg-slate-900 text-white p-3 rounded-xl font-medium hover:bg-black transition-all">บันทึกข้อมูล</button>
      </section>

      {/* ช่องค้นหา */}
      <input type="text" placeholder="ค้นหาชื่อสินค้า..." value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-transparent border-b border-slate-200 p-4 text-xl font-light outline-none focus:border-blue-500 transition-all" />

      {/* รายการสินค้า */}
      <div className="space-y-4">
        {filtered.map(p => (
          <div key={p.id} className={`p-6 rounded-2xl border flex items-center justify-between transition-all ${p.quantity === 0 ? 'bg-rose-50/50 border-rose-100' : 'bg-white border-slate-100 hover:shadow-md'}`}>
            <div>
              <h3 className="font-semibold text-slate-800 text-lg">{p.name}</h3>
              <p className="text-slate-400 text-sm">฿{p.price.toLocaleString()} — <span className={p.quantity === 0 ? 'text-rose-500 font-bold' : ''}>คงเหลือ {p.quantity}</span></p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(p.id, -1)} className="w-10 h-10 rounded-full hover:bg-slate-100 font-bold text-slate-600">-</button>
              <button onClick={() => updateQuantity(p.id, 1)} className="w-10 h-10 rounded-full hover:bg-slate-100 font-bold text-slate-600">+</button>
              <button onClick={() => deleteProduct(p.id)} className="ml-4 text-slate-300 hover:text-rose-500 transition-colors">ลบ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
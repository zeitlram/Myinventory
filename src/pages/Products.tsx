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
  const canAdd = form.name.trim() !== '' && form.price !== '' && form.quantity !== '';

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
      {/* ส่วนฟอร์มเพิ่มสินค้า */}
      <section className="rounded-[2rem]border border-slate-200 bg-white p-8 shadow-[0_30px_60px_-35px_rgba(15,23,42,0.2)]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">ADD PRODUCT</h1>
            <p className="mt-2 text-sm text-slate-700">เพิ่มสินค้าใหม่และจัดการสต๊อกได้ง่ายในที่เดียว</p>
          </div>
          <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            รายการทั้งหมด: <span className="text-slate-900">{products.length}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="ชื่อสินค้า"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />
          <input
            type="number"
            placeholder="ราคา"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />
          <input
            type="number"
            placeholder="จำนวน"
            value={form.quantity}
            onChange={e => setForm({ ...form, quantity: e.target.value })}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          onClick={() => {
            if (!canAdd) return;
            addProduct({ name: form.name.trim(), price: Number(form.price), quantity: Number(form.quantity) });
            setForm({ name: '', price: '', quantity: '' });
          }}
          disabled={!canAdd}
          className="mt-6 w-full rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          บันทึกข้อมูล
        </button>
      </section>

      {/* ส่วนแสดงรายการสินค้า */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">รายการสินค้า</h2>
            <p className="mt-1 text-sm text-slate-500">ค้นหา แก้ไข หรือดูสถานะสต๊อกได้อย่างรวดเร็ว</p>
          </div>
          <input
            type="text"
            placeholder="ค้นหาชื่อสินค้า..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full min-w-[220px]rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100 sm:w-auto"
          />
        </div>

        <div className="grid gap-4">
          {filtered.map(p => (
            <div
              key={p.id}
              className={`overflow-hidden rounded-[1.75rem] border p-6 transition ${
                p.quantity === 0 ? 'bg-rose-50 border-rose-200' : 'bg-white border-slate-200 hover:shadow-lg'
              }`}
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-semibold text-slate-900">{p.name}</h3>
                    {p.quantity === 0 && (
                      <span className="rounded-full bg-rose-100 px-3 py-1 text-[10px] font-bold text-rose-700">หมด</span>
                    )}
                  </div>
                  <div className="text-sm text-slate-500">
                    ฿{p.price.toLocaleString()} — <span className={p.quantity === 0 ? 'text-rose-600 font-bold' : ''}>คงเหลือ {p.quantity}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(p.id, -1)} disabled={p.quantity === 0} className="h-10 w-10 rounded-full border border-slate-200 hover:bg-slate-100">-</button>
                  <button onClick={() => updateQuantity(p.id, 1)} className="h-10 w-10 rounded-full border border-slate-200 hover:bg-slate-100">+</button>
                  <button onClick={() => deleteProduct(p.id)} className="ml-2 text-sm font-semibold text-rose-600 hover:text-rose-700">ลบ</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
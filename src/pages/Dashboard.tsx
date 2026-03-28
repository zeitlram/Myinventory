import type { Product } from '../types';

export default function Dashboard({ products }: { products: Product[] }) {
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const outOfStock = products.filter(p => p.quantity === 0).length;

  const cards = [
    { label: 'รายการทั้งหมด', value: products.length, unit: 'ชนิด' },
    { label: 'มูลค่ารวมสต๊อก', value: `฿${totalValue.toLocaleString()}`, unit: '' },
    { label: 'สินค้าหมดคลัง', value: outOfStock, unit: 'รายการ', alert: outOfStock > 0 },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-10 tracking-tight text-slate-800">แดชบอร์ด</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm shadow-slate-200/50">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{card.label}</p>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-semibold ${card.alert ? 'text-rose-500' : 'text-slate-800'}`}>{card.value}</span>
              <span className="text-slate-400 text-sm">{card.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
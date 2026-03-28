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
    
      <h1 className="text-5xl font-black mb-12 tracking-tighter text-black uppercase">
        Dashboard
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200">
            <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">{card.label}</p>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-bold ${card.alert ? 'text-rose-500' : 'text-slate-900'}`}>
                {card.value}
              </span>
              <span className="text-slate-500 text-sm font-medium">{card.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function ProductFAQSection({ product }) {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: `How do I receive ${product.name} after ordering?`,
      a: 'You can have Dr. Megan bring it right to your door on your next scheduled mobile visit, or coordinate a quick local pickup in Cottonwood with Emily.',
    },
    {
      q: 'Do I need a prescription to purchase this item?',
      a: 'No prescription is required for items in our Clinic Shop. However, if your animal is on other medications, mention it in your visit notes so Dr. Megan can double-check compatibility.',
    },
    {
      q: `Is this safe for all ${product.category.toLowerCase()}?`,
      a: `This formula is vet-curated for ${product.category.toLowerCase()}. Always follow the dosage instructions on the label, and reach out if your animal is pregnant, nursing, or has a chronic condition.`,
    },
    {
      q: 'Can I request a recurring restock?',
      a: 'Yes! Just let Emily know when she confirms your order and we can keep it stocked on the mobile unit for your regular visits.',
    },
  ];

  return (
    <section className="mt-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-teal-lux">
            <HelpCircle className="h-4 w-4" /> Product FAQs
          </span>
          <h2 className="font-serif mt-2 text-3xl font-bold text-emerald-950">
            Common Questions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Have a specific question about dosing or whether this fits your pet or herd?
          </p>
          <Link
            to="/client-portal"
            className="btn-luxury mt-5 inline-flex rounded-xl px-5 py-2.5 text-xs font-bold text-white"
          >
            Ask Dr. Megan’s Team
          </Link>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="glass-light overflow-hidden rounded-2xl shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-emerald-950"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-teal-lux transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-stone-200/70 px-5 py-4 text-sm leading-relaxed text-stone-600">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
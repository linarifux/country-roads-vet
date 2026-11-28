import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Are you currently accepting new clients?',
    a: 'We operate as a small two-person mobile practice and are frequently at full capacity to ensure timely care for our established clients. Please check the top status banner or join our waitlist to be notified when spots open.',
  },
  {
    q: 'How do existing clients request a prescription refill?',
    a: 'Use the "Existing Clients" portal to submit your pet or livestock details and medication name. Please allow 2–3 business days for refill approval and pickup/shipping coordination.',
  },
  {
    q: 'Do you have mobile X-ray equipment?',
    a: 'Yes! We carry digital mobile radiography equipment right in our truck for convenient on-site diagnostics.',
  },
  {
    q: 'What if my animal has an after-hours or life-threatening emergency?',
    a: 'As a small mobile practice, we cannot guarantee 24/7 emergency availability. Please contact one of the local 24/7 emergency veterinary hospitals listed below immediately.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-pine-900">
          Frequently Asked Questions
        </h2>
        <p className="mt-2 text-stone-600">
          Quick answers to save you a phone call.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="rounded-xl border border-stone-200 bg-white">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-pine-900"
              >
                <span>{item.q}</span>
                <ChevronDown className={`h-5 w-5 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="border-t border-stone-100 px-5 py-4 text-sm leading-relaxed text-stone-600">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
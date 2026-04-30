import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Who qualifies for adult day health services?",
    answer: "Generally, adults who require supervision or medical oversight during the day due to physical, mental, or cognitive challenges (like Alzheimer's or dementia) qualify. We conduct a free intake assessment to determine eligibility."
  },
  {
    question: "What are your hours of operation?",
    answer: "Our center is open Monday through Friday from 7:00 AM to 6:00 PM. We are closed on major holidays."
  },
  {
    question: "Do you provide transportation?",
    answer: "Yes, we provide door-to-door transportation for participants living within our service area (typically a 15-mile radius). Our vans are ADA-compliant and wheelchair accessible."
  },
  {
    question: "How is the cost of care covered?",
    answer: "We accept Medicaid (state insurance), Managed Long Term Care (MLTC) plans, VA benefits, and Private Pay. Our social workers can assist you in verifying your coverage."
  },
  {
    question: "What kind of activities do you offer?",
    answer: "Our activities are diverse and tailored to participant interests. They include group exercises, arts and crafts, music therapy, holiday celebrations, cognitive games, and local community guest visits."
  },
  {
    question: "Can my loved one stay for just a half-day?",
    answer: "We typically suggest full-day enrollment to ensure participants get the full benefit of our medical and social programming, but we can discuss flexible scheduling during the assessment."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-24 bg-white min-h-screen">
      <section className="bg-brand-light py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-brand-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">FAQ</h2>
          <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Everything you need to know about our care process, eligibility, and daily life at CompassionCare.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 font-light">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="border border-slate-100 rounded-3xl bg-slate-50 overflow-hidden transition-all duration-300"
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-8 text-left hover:bg-slate-100 transition-colors"
                >
                  <span className="text-lg font-display font-semibold text-slate-900 pr-8">{faq.question}</span>
                  {openIndex === i ? <ChevronUp className="h-5 w-5 text-brand-primary" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
                </button>
                {openIndex === i && (
                  <div className="px-8 pb-8 animate-in slide-in-from-top-2 duration-300">
                    <p className="text-slate-600 leading-relaxed italic border-t border-slate-200 pt-6">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

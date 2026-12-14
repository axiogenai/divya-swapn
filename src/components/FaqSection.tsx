import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { RoutePath } from '@/lib/router';
import { useLanguage } from '@/lib/useLanguage';

interface FaqSectionProps {
  onNavigate: (to: RoutePath, query?: string) => void;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'tax-exemption',
    question:
      'Are donations to Divyaswapn Foundation eligible for tax exemption?',
    answer:
      'Yes. Divyaswapn Foundation holds approved 80G and 12A statutory registrations and is verified on NITI Aayog NGO Darpan. Every eligible contribution receives an official donation receipt for tax exemption.',
  },
  {
    id: 'volunteer-drives',
    question: 'How can I volunteer or join an upcoming field drive?',
    answer:
      'You can reserve a volunteer slot directly on our Events & Field Drives page or submit your availability through Get Involved. We regularly host preventive health camps, zero-waste workshops, STEM kit distributions, and sapling maintenance drives.',
  },
  {
    id: 'csr-municipal',
    question:
      'How do municipal councils and CSR partners collaborate with the foundation?',
    answer:
      'We work alongside Nagar Parishads, Nagar Panchayats, Zilha Parishads, and corporate CSR teams on Solid & Liquid Waste Management (SLWM), Swachh Bharat IEC citizen campaigns, rural health camps, and school learning clusters.',
  },
  {
    id: 'regions-covered',
    question: 'Which districts in Maharashtra does Divyaswapn Foundation cover?',
    answer:
      'Our field teams operate across 9 Maharashtra districts — including Kolhapur, Sangli, Satara, Pune, Solapur, Ratnagiri, Palghar, Sindhudurg, and Chhatrapati Sambhajinagar — spanning more than 50 wards and Gram Panchayats.',
  },
  {
    id: 'transparency',
    question: 'How is field impact verified and audited?',
    answer:
      'All field drives maintain GPS-logged operational records, beneficiary rosters, and annual audited financial statements. Outcomes are reviewed with civic and institutional partners each year.',
  },
  {
    id: 'sponsor-program',
    question:
      'Can I direct my contribution toward a specific program or camp?',
    answer:
      'Yes. Individual supporters and institutional donors can dedicate funds toward Girls STEM Kits, Preventive Health Camps, Zero-Waste Composting hubs, or Sahyadri native tree plantation via the Get Involved page.',
  },
];

export function FaqSection({ onNavigate }: FaqSectionProps) {
  const isMr = useLanguage() === 'mr';
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="scroll-mt-24 bg-[#faf9f5] py-14 sm:py-18"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Static Intro */}
          <div className="min-w-0 lg:col-span-4">
            <div translate={isMr ? 'no' : undefined} className={isMr ? 'notranslate' : undefined}>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5f7d3a]">
                {isMr ? 'महत्त्वाचे प्रश्न' : 'Common Questions'}
              </p>
              <h2 className="mt-2 break-words text-[clamp(1.5rem,4.5vw,2.25rem)] font-extrabold tracking-tight text-[#142218]">
                {isMr ? 'नेहमी विचारले जाणारे प्रश्न' : 'Frequently Asked Questions'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4e5d52] sm:text-[15px]">
                {isMr
                  ? '८०जी कर-सवलत देणगी, नगरपालिकांसोबतचे काम आणि आमच्या उपक्रमांमध्ये सहभागी होण्याबद्दल सोपी माहिती.'
                  : 'Clear answers on 80G tax-exempt donations, municipal & CSR collaborations, and joining field drives across Maharashtra.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="group inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#142218] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#faf9f5] transition-all duration-150 hover:bg-[#233a29] active:scale-[0.985] sm:gap-2 sm:px-5"
                >
                  <span>Ask Our Team</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved', 'tab=donate')}
                  className="inline-flex min-h-[42px] items-center whitespace-nowrap rounded-full border border-[#dcd6c4] bg-white px-4 py-2.5 text-xs font-bold text-[#142218] transition-colors hover:border-[#142218]/40 hover:bg-[#f4f1e6] active:scale-[0.985] sm:px-5"
                >
                  Support a Drive
                </button>
              </div>
            </div>
          </div>

          {/* Right Architectural Accordion */}
          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-[#142218]/12 border-y border-[#142218]/15">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="group">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors sm:py-6"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                        <span className="shrink-0 font-mono text-[11px] tracking-[0.18em] text-[#8a826f]">
                          0{idx + 1}
                        </span>
                        <span className="text-[15px] font-semibold leading-snug text-[#142218] transition-colors group-hover:text-[#4e7a25] sm:text-[17px]">
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'border-[#142218] bg-[#142218] text-white'
                            : 'border-[#142218]/20 bg-white text-[#142218] group-hover:border-[#142218]'
                        }`}
                      >
                        <Plus
                          className={`h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-9 pr-10 text-sm leading-relaxed text-[#46554a] sm:pl-10 sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

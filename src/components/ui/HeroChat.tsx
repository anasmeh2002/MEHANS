import { motion } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { WhatsAppIcon } from './WhatsAppIcon';

/* Sample WhatsApp conversation shown next to the hero text. */
export function HeroChat({ show }: { show: boolean }) {
  const { t } = useLanguage();
  const messages = [
    { ai: false, text: t.heroChat.lead1 },
    { ai: true, text: t.heroChat.ai1 },
    { ai: false, text: t.heroChat.lead2 },
    { ai: true, text: t.heroChat.ai2 },
    { ai: false, text: t.heroChat.lead3 },
  ];

  const step = (i: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: show ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.45, delay: 0.5 + i * 0.45, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="w-full max-w-[420px] mx-auto lg:mx-0 lg:ms-auto rounded-lg border border-gold-500/25 bg-[#101010]/95 shadow-luxury overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
        <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center flex-shrink-0">
          <WhatsAppIcon size={19} />
        </span>
        <div className="min-w-0">
          <p className="text-stone-100 text-[14px] font-semibold leading-tight">{t.heroChat.title}</p>
          <p className="text-stone-400 text-[12px] leading-tight mt-0.5">{t.heroChat.sample}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 p-4">
        {messages.map((m, i) => (
          <motion.p
            key={i}
            {...step(i)}
            className={`max-w-[84%] px-3.5 py-2.5 rounded-lg text-[14px] leading-[1.5] ${
              m.ai ? 'self-end bg-[#1d4a3a] text-white' : 'self-start bg-white/10 text-stone-100'
            }`}
          >
            {m.text}
          </motion.p>
        ))}
        <motion.div
          {...step(messages.length)}
          className="flex items-center gap-2.5 mt-1 px-3.5 py-3 rounded-lg border border-gold-500/35 bg-gold-500/10"
        >
          <CalendarCheck size={18} className="text-gold-500 flex-shrink-0" />
          <span className="text-stone-100 text-[13px] font-medium">{t.heroChat.result}</span>
        </motion.div>
      </div>
    </div>
  );
}

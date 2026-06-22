import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';
import { OWNER as fallbackOwner } from '../constants';
import { useOwner } from '../hooks/useFirestore';

const Footer = () => {
  const { t } = useLanguage();
  const { owner } = useOwner();
  const data = owner || fallbackOwner;

  return (
    <section className="min-w-screen w-screen h-[100dvh] flex flex-col justify-between p-12 md:p-20 shrink-0">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="font-mono text-xs text-ink-muted tracking-widest uppercase"
      >
        {t('Contact', 'Kontak')}
      </motion.p>

      <div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-serif text-6xl md:text-8xl font-light tracking-tightest text-ink mb-8 leading-none"
        >
          {t("Let's work\ntogether.", "Mari bekerja\nbersama.")}
        </motion.h2>
        <a
          href={`mailto:${data.email}`}
          className="font-mono text-ink-muted hover:text-ink transition-colors text-sm cursor-pointer"
        >
          {data.email} ↗
        </a>
      </div>

      <div className="flex justify-between items-end">
        <p className="font-mono text-xs text-ink-muted">
          © {new Date().getFullYear()} {data.name}
        </p>
        <div className="flex gap-4 md:gap-6 flex-wrap justify-end">
          <a href={data.shop} target="_blank" rel="noreferrer"
            className="font-mono text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer">{t('Bookstore', 'Toko Buku')}</a>
          <a href={data.instagram} target="_blank" rel="noreferrer"
            className="font-mono text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer">Instagram</a>
        </div>
      </div>
    </section>
  );
};

export default Footer;
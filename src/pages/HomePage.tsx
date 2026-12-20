import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';

export function HomePage() {
  return (
    <Layout title="roberto zanolli" isHomepage>
      <motion.div
        className="intro-block"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.h1
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          name = &apos;roberto zanolli&apos;
        </motion.h1>
        <motion.p
          className="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          full stack developer passionate about ml and ai.
          <br />
          nerd, currently working with <strong>laif srl</strong>.
          <br />
          part of{' '}
          <a
            href="https://semantique-team.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>semantique-team</strong>
          </a>
          .
          <br />
          studying artificial intelligence <br />
          at alma mater studiorum university of bologna.
        </motion.p>
      </motion.div>
    </Layout>
  );
}

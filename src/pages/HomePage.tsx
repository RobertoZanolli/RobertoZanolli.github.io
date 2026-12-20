import { Layout } from '../components/Layout';

export function HomePage() {
  return (
    <Layout title="roberto zanolli" isHomepage>
      <div className="intro-block">
        <h1>name = &apos;roberto zanolli&apos;</h1>
        <p className="intro">
          full stack developer passionate about ml and ai.
          <br />
          nerd, currently working with <strong>laif srl</strong>.
          <br />
          studying artificial intelligence <br />
          at alma mater studiorum university of bologna.
        </p>
      </div>
    </Layout>
  );
}

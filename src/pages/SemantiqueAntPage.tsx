import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export function SemantiqueAntPage() {
  return (
    <Layout title="semantique ant - roberto zanolli">
      <div className="dokkument-hero">
        <h1 className="dokkument-title">semantique ant</h1>
        <p className="dokkument-tagline">
          lightweight open-source decision models for calibrated candidate scoring
        </p>
        <span className="status-badge">open source — apache-2.0</span>
      </div>

      <section className="content-section">
        <h2>// overview</h2>
        <p>
          semantique ant is a family of lightweight &ldquo;system 1&rdquo; decision models built by{' '}
          <a
            href="https://semantique-team.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            semantique-team
          </a>
          . instead of relying on slow, open-ended text generation for every routing or selection
          step, ant models focus on fast, calibrated candidate scoring and ranking.
        </p>
        <p className="paragraph-spaced">
          both models are built on qwen3.5 backbones and designed for local-first and edge-friendly
          serving, with calibrated probabilities that support execute-or-escalate decision policies.
        </p>
      </section>

      <section className="content-section">
        <h2>// models</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h3>ant-08b</h3>
            <p>
              built on <code>qwen3.5-0.8b</code>. optimized for calibrated candidate scoring,
              edge deployment, and local-first pipelines under the apache-2.0 license.
            </p>
          </div>
          <div className="feature-item">
            <h3>ant-4b</h3>
            <p>
              built on <code>qwen3.5-4b</code>. scaled variant for text candidate ranking and
              calibrated probabilities with execute/escalate policies, paired with a fastapi serving
              layer and web playground.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>// why system 1 decision models</h2>
        <div className="feature-grid feature-grid--compact">
          <div className="feature-item">
            <h3>calibrated scores</h3>
            <p>
              probabilities you can actually threshold, letting pipelines decide when to act
              directly and when to escalate to a larger model.
            </p>
          </div>
          <div className="feature-item">
            <h3>local-first</h3>
            <p>
              compact footprints designed to run locally or at the edge without heavy inference
              infrastructure.
            </p>
          </div>
          <div className="feature-item">
            <h3>open weights</h3>
            <p>
              released openly on github and hugging face under semantique-team so anyone can
              inspect, serve, and adapt them.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>// stack</h2>
        <div className="tech-grid">
          <div className="tech-item">qwen3.5-0.8b</div>
          <div className="tech-item">qwen3.5-4b</div>
          <div className="tech-item">fastapi</div>
          <div className="tech-item">hugging face</div>
        </div>
      </section>

      <section className="content-section">
        <h2>// links</h2>
        <div className="action-links">
          <a
            href="https://semantique-team.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link primary"
          >
            semantique-team site →
          </a>
          <a
            href="https://github.com/semantique-team/ant-08b"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link"
          >
            ant-08b on github →
          </a>
          <a
            href="https://github.com/semantique-team/ant-4b"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link"
          >
            ant-4b on github →
          </a>
          <a
            href="https://huggingface.co/semantique-team"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link"
          >
            hugging face →
          </a>
        </div>
      </section>

      <p className="back-link">
        <Link to="/work">← back to projects</Link>
      </p>
    </Layout>
  );
}

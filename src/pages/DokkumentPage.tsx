import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ImageSlider, SlideItem } from '../components/ImageSlider';

const DOKKUMENT_SLIDES: SlideItem[] = [
  { src: '/images/dokkument_slider/full_output.png', alt: 'Dokkument CLI full output example' },
  { src: '/images/dokkument_slider/help_output.png', alt: 'Dokkument CLI help command output' },
];

export function DokkumentPage() {
  return (
    <Layout title="dokkument - roberto zanolli">
      <div className="dokkument-hero">
        <h1 className="dokkument-title">dokkument</h1>
        <p className="dokkument-tagline">zero-dependency, ai-ready cli documentation manager</p>
      </div>

      <section className="content-section">
        <h2>// overview</h2>
        <p>
          dokkument is a cli tool born from frustration — constantly switching between my terminal
          and browser to look up documentation, api references, and project links. i wanted a faster
          way, a way that kept me in the flow of development.
        </p>
        <p className="paragraph-spaced">
          it uses plain, git-friendly .dokk files as a single source of truth for both humans and
          ai coding agents. the core stays zero-dependency python, while adding optional inline
          context, structured json output, live link checking, markdown export for agents.md /
          claude.md, and an optional mcp server.
        </p>
      </section>

      <section className="content-section">
        <h2>// preview</h2>
        <ImageSlider label="// terminal screenshots" slides={DOKKUMENT_SLIDES} />
      </section>

      <section className="content-section">
        <h2>// how it works</h2>
        <div className="code-block">
          <pre>
            <code>{`# === backend ===
"api reference" -> "https://api.example.com/openapi.json" | openapi schema and endpoints
"runbook prod"  -> "https://wiki.example.com/runbook"     | deploy and rollback steps

# === operations ===
"dashboard"     -> "https://status.example.com"           | latency and error metrics`}</code>
          </pre>
        </div>
        <p className="code-note">
          place the .dokk file in your project directory (or fall back to <code>~/.dokk</code>).
          run <code>dokk</code> for the interactive menu, or add <code>--find</code>,{' '}
          <code>--format json</code>, and <code>--check</code> for scripts and agents.
        </p>
      </section>

      <section className="content-section">
        <h2>// features</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h3>ai-ready context &amp; export</h3>
            <p>
              add optional <code>| context</code> notes per link and export a compact table for{' '}
              <code>AGENTS.md</code> or <code>CLAUDE.md</code> with{' '}
              <code>dokk --list --format agents</code>.
            </p>
          </div>
          <div className="feature-item">
            <h3>optional mcp server</h3>
            <p>
              install <code>dokkument[mcp]</code> and run <code>dokk --mcp</code> to expose
              read-only <code>list_docs</code>, <code>find_doc</code>, and <code>get_doc</code>{' '}
              tools to coding agents.
            </p>
          </div>
          <div className="feature-item">
            <h3>fast cli workflows</h3>
            <p>
              use the short <code>dokk</code> alias with <code>--init</code>, <code>--add</code>,{' '}
              <code>--find</code>, <code>--print</code>, and <code>--copy</code>, plus automatic
              project-root and <code>~/.dokk</code> lookup.
            </p>
          </div>
          <div className="feature-item">
            <h3>zero-dependency core</h3>
            <p>
              pure python stdlib — including <code>dokk --check</code> for live http reachability
              checks and structured <code>--format json</code> output.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>// installation</h2>
        <div className="install-section">
          <h3>via pip / pipx / uv</h3>
          <div className="code-block">
            <pre>
              <code>{`pip install dokkument
# optional mcp server for ai coding agents
pip install "dokkument[mcp]"`}</code>
            </pre>
          </div>
        </div>
        <div className="action-links">
          <a
            href="https://github.com/RobertoZanolli/dokkument"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link primary"
          >
            view on github →
          </a>
          <a
            href="https://pypi.org/project/dokkument/"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link"
          >
            view on pypi →
          </a>
        </div>
      </section>

      <section className="content-section">
        <h2>// status</h2>
        <p>
          dokkument v1.1.1 is published on pypi with a zero-dependency core and optional mcp
          support. contributions, issues, and feedback are welcome on the github repository.
        </p>
      </section>

      <p className="back-link">
        <Link to="/work">← back to projects</Link>
      </p>
    </Layout>
  );
}

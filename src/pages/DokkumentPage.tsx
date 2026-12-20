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
        <p className="dokkument-tagline">command-line documentation manager</p>
      </div>

      <section className="content-section">
        <h2>// overview</h2>
        <p>
          dokkument is a cli tool born from frustration — constantly switching between my terminal
          and browser to look up documentation, api references, and project links. i wanted a faster
          way, a way that kept me in the flow of development.
        </p>
        <p className="paragraph-spaced">
          the solution was simple: create a lightweight command-line tool that uses human-readable
          .dokk files to store your most important links. with a single command, you can open any
          resource directly from your terminal. no context switching, no breaking your workflow.
          just pure productivity.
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
            <code>{`# === my project links ===
"documentation" -> "https://docs.example.com"
"api reference" -> "https://api.example.com"
"dashboard" -> "https://dashboard.example.com"`}</code>
          </pre>
        </div>
        <p className="code-note">
          place the .dokk file in your project directory. run <code>dokkument</code> to see all
          available links.
        </p>
      </section>

      <section className="content-section">
        <h2>// features</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h3>fast access</h3>
            <p>
              open any documentation or link with a single command. no typing long urls or searching
              through bookmarks.
            </p>
          </div>
          <div className="feature-item">
            <h3>simple format</h3>
            <p>
              .dokk files use a clean, readable key-value format. edit them with any text editor,
              version control with git.
            </p>
          </div>
          <div className="feature-item">
            <h3>project-based</h3>
            <p>
              each project can have its own .dokk file. the tool automatically finds and uses the
              file in your current directory.
            </p>
          </div>
          <div className="feature-item">
            <h3>zero dependencies</h3>
            <p>
              built with python, requires no external services or databases. works offline, keeps
              your links private.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>// installation</h2>
        <div className="install-section">
          <h3>via pip</h3>
          <div className="code-block">
            <pre>
              <code>pip install dokkument</code>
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
          dokkument is published and available on pypi. it&apos;s a stable tool that i use daily in
          my own development workflow. contributions, issues, and feedback are welcome on the github
          repository.
        </p>
      </section>

      <p className="back-link">
        <Link to="/work">← back to projects</Link>
      </p>
    </Layout>
  );
}

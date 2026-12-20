import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ImageSlider, SlideItem } from '../components/ImageSlider';

const ENYS_SLIDES: SlideItem[] = [
  { src: '/images/enys_slider/enys-1.png', alt: 'enys app screenshot 1' },
  { src: '/images/enys_slider/enys-2.png', alt: 'enys app screenshot 2' },
];

export function EnysPage() {
  return (
    <Layout title="enys - roberto zanolli">
      <div className="enys-hero">
        <h1 className="enys-title">enys</h1>
        <p className="enys-tagline">ai-powered fitness companion</p>
        <span className="status-badge">work in progress — coming soon</span>
      </div>

      <section className="content-section">
        <h2>// overview</h2>
        <p>
          enys is a web application that combines artificial intelligence with fitness tracking.
          it&apos;s designed to be your complete fitness companion — generating personalized workout
          splits, tracking your weight and progress over time, and providing ai-powered insights to
          help you train smarter.
        </p>
        <p className="paragraph-spaced">
          the app features multiple ai-powered tools working together: a conversational chatbot
          interface for natural interactions, an intelligent workout split generator that creates
          personalized routines, weight tracking with visual progress charts, and an insights
          engine that analyzes your data to surface meaningful patterns and recommendations.
        </p>
      </section>

      <section className="content-section">
        <h2>// preview</h2>
        <ImageSlider label="// enys.vercel.app screenshots" slides={ENYS_SLIDES} />
        <div className="action-links">
          <a
            href="https://enys.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="action-link primary"
          >
            open enys.vercel.app →
          </a>
        </div>
      </section>

      <section className="content-section">
        <h2>// features</h2>
        <div className="feature-grid feature-grid--compact">
          <div className="feature-item">
            <h3>ai chatbot</h3>
            <p>
              conversational interface for natural interactions. ask questions, get advice, and
              receive personalized guidance.
            </p>
          </div>
          <div className="feature-item">
            <h3>workout split generator</h3>
            <p>
              creates personalized workout splits based on your goals, schedule, and preferences.
              already implemented and working.
            </p>
          </div>
          <div className="feature-item">
            <h3>weight tracking</h3>
            <p>
              log your weight over time with visual charts and progress indicators. currently in
              development.
            </p>
          </div>
          <div className="feature-item">
            <h3>ai insights</h3>
            <p>
              analyzes your training data to surface patterns, trends, and personalized
              recommendations. coming soon.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2>// technical stack</h2>
        <p>built with modern web technologies for performance and scalability:</p>
        <div className="tech-grid">
          <div className="tech-item">next.js</div>
          <div className="tech-item">supabase auth</div>
          <div className="tech-item">ai integration</div>
          <div className="tech-item">typescript</div>
        </div>
      </section>

      <section className="content-section">
        <h2>// status</h2>
        <p>
          enys is currently in active development as a personal project. i&apos;m building this to
          explore the intersection of ai and fitness technology, with plans to open it to the public
          when it reaches a stable state.
        </p>
        <p className="paragraph-spaced">
          <strong>implemented:</strong> ai chatbot, workout split generator.
          <br />
          <strong>in development:</strong> weight tracking, ai-powered insights and analytics.
        </p>
      </section>

      <p className="back-link">
        <Link to="/work">← back to projects</Link>
      </p>
    </Layout>
  );
}

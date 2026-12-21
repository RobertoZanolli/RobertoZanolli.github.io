import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { EnysPage } from './pages/EnysPage';
import { DokkumentPage } from './pages/DokkumentPage';
import { SemantiqueAntPage } from './pages/SemantiqueAntPage';
import { QuotesPage } from './pages/QuotesPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/semantique-ant" element={<SemantiqueAntPage />} />
          <Route path="/enys" element={<EnysPage />} />
          <Route path="/dokkument" element={<DokkumentPage />} />
          <Route path="/quotes" element={<QuotesPage />} />

          {/* Legacy static HTML redirects */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/data-projects.html" element={<Navigate to="/work" replace />} />
          <Route path="/enys.html" element={<Navigate to="/enys" replace />} />
          <Route path="/dokkument.html" element={<Navigate to="/dokkument" replace />} />
          <Route path="/quotes.html" element={<Navigate to="/quotes" replace />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

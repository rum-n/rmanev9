import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { PathProvider } from "./context/PathContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ColorProvider } from "./context/ColorContext";

// Content-heavy pages load on demand, so landing on the homepage doesn't pull
// the flashcard deck, the system design material and every article body.
const Projects = lazy(() =>
  import("./pages/Projects").then((m) => ({ default: m.Projects })),
);
const Writing = lazy(() =>
  import("./pages/Writing").then((m) => ({ default: m.Writing })),
);
const BlogPost = lazy(() =>
  import("./pages/BlogPost").then((m) => ({ default: m.BlogPost })),
);
const Speaking = lazy(() =>
  import("./pages/Speaking").then((m) => ({ default: m.Speaking })),
);
const Flashcards = lazy(() =>
  import("./pages/Flashcards").then((m) => ({ default: m.Flashcards })),
);
const SystemDesign = lazy(() =>
  import("./pages/SystemDesign").then((m) => ({ default: m.SystemDesign })),
);

function App() {
  return (
    <ThemeProvider>
      <ColorProvider>
        <PathProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </PathProvider>
      </ColorProvider>
    </ThemeProvider>
  );
}

const PageFallback = () => (
  <div className="w-full px-md md:px-xl py-3xl text-sm font-medium text-secondary">
    Loading...
  </div>
);

const AppContent = () => {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route
          path="/projects/devjob-flashcards"
          element={<Flashcards />}
        />
        <Route path="/writing" element={<Writing />} />
        <Route path="/writing/:slug" element={<BlogPost />} />
        <Route path="/speaking" element={<Speaking />} />
        <Route path="/system-design" element={<SystemDesign />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Suspense>
  );
};

export default App;

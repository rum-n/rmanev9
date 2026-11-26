import { Home } from "./pages/Home";
import { Projects } from "./pages/Projects";
import { Writing } from "./pages/Writing";
import { Speaking } from "./pages/Speaking";
import { Flashcards } from "./pages/Flashcards";
import { BlogPost } from "./pages/BlogPost";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PathProvider } from "./context/PathContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ColorProvider } from "./context/ColorContext";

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

const AppContent = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route
        path="/projects/devjob-flashcards"
        element={<Flashcards />}
      />
      <Route path="/writing" element={<Writing />} />
      <Route path="/speaking" element={<Speaking />} />
      <Route path="/writing/:slug" element={<BlogPost />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default App;

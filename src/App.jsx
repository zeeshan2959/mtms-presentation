import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PageTransitionDirectionProvider } from "./context/PageTransitionDirectionContext";
import { PresentationModeProvider } from "./context/PresentationModeContext";
import MainLayout from "./components/layout/MainLayout";
import PresentationViewer from "./components/presentation/PresentationViewer";
import { SLIDES_CONFIG } from "./config/slides";

function PresentationStage() {
  return <PresentationViewer slides={SLIDES_CONFIG} />;
}

function App() {
  return (
    <BrowserRouter>
      <PageTransitionDirectionProvider>
        <PresentationModeProvider totalSlides={SLIDES_CONFIG.length}>
          <MainLayout>
            <Routes>
              <Route path="*" element={<PresentationStage />} />
            </Routes>
          </MainLayout>
        </PresentationModeProvider>
      </PageTransitionDirectionProvider>
    </BrowserRouter>
  );
}

export default App;

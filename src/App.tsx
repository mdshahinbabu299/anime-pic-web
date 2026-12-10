import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { FavoritesProvider } from './hooks/useFavoritesContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Navbar, Footer } from './components/layout/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Characters from './pages/Characters';
import CharacterDetails from './pages/CharacterDetails';
import Favorites from './pages/Favorites';
import ImagePreview from './pages/ImagePreview';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <FavoritesProvider>
          <div className="flex min-h-screen flex-col bg-base text-white">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/characters" element={<Characters />} />
                <Route path="/character/:slug" element={<CharacterDetails />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/image/:id" element={<ImagePreview />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </FavoritesProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

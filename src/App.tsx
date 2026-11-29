import { useState } from 'react';
import { Header } from './components/Header';
import type { PageId } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Concept } from './pages/Concept';
import { Contacts } from './pages/Contacts';
import type { Language } from './data/translations';
import type { Dish } from './data/dishes';
import { AnimatePresence, motion } from 'framer-motion';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [language, setLanguage] = useState<Language>('ro');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ro' ? 'ru' : 'ro'));
  };

  return (
    <div className="min-h-screen bg-[#0E0C0A] text-[#F5F1EB] flex flex-col font-sans selection:bg-[#F4B41A] selection:text-[#0E0C0A]">
      {/* Fixed Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={toggleLanguage}
      />

      {/* Main Content with Route Transitions */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Home
                language={language}
                onNavigate={handleNavigate}
                selectedDish={selectedDish}
                onDishSelect={setSelectedDish}
              />
            </motion.div>
          )}

          {currentPage === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Menu
                language={language}
                selectedDish={selectedDish}
                onDishSelect={setSelectedDish}
              />
            </motion.div>
          )}

          {currentPage === 'concept' && (
            <motion.div
              key="concept"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Concept 
                language={language} 
                onNavigate={handleNavigate}
              />
            </motion.div>
          )}

          {currentPage === 'contacts' && (
            <motion.div
              key="contacts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Contacts 
                language={language}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <Footer 
        language={language} 
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;

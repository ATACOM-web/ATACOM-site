import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CategoryFilter } from './data/atacomData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CatalogSection } from './components/CatalogSection';
import { ProcessSection } from './components/ProcessSection';
import { SolutionsEstimatorSection } from './components/SolutionsEstimatorSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [quoteCategory, setQuoteCategory] =
    useState<Exclude<CategoryFilter, 'all'>>('computing');
  const [quoteNote, setQuoteNote] = useState('');
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);

  const scrollToContact = () => {
    const target = document.getElementById('lien-he');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForQuote = (
    category: Exclude<CategoryFilter, 'all'>,
    note: string
  ) => {
    setQuoteCategory(category);
    setQuoteNote(note);
    setSelectionTimestamp(Date.now());
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Analytics />
      <Navbar onRequestQuote={scrollToContact} />

      <main className="flex-1">
        <HeroSection onRequestQuote={scrollToContact} />
        <AboutSection />
        <CatalogSection onSelectCategoryForQuote={handleSelectForQuote} />
        <ProcessSection />
        <SolutionsEstimatorSection onApplyScopeToQuote={handleSelectForQuote} />
        <ContactSection
          preselectedCategory={quoteCategory}
          prefilledNote={quoteNote}
          selectionTimestamp={selectionTimestamp}
        />
      </main>

      <Footer />
    </div>
  );
}

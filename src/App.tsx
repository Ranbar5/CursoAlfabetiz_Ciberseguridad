import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ChapterViewer } from './components/ChapterViewer';
import { chapters } from './data/chapters';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

function App() {
  const [currentChapter, setCurrentChapter] = useState<number | null>(null);
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  // Cargar progreso guardado
  useEffect(() => {
    const saved = localStorage.getItem('course-progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCompletedChapters(parsed.completedChapters || []);
      } catch (e) {
        console.error('Error loading progress:', e);
      }
    }
  }, []);

  // Guardar progreso
  useEffect(() => {
    localStorage.setItem('course-progress', JSON.stringify({
      completedChapters,
      lastVisited: currentChapter
    }));
  }, [completedChapters, currentChapter]);

  const handleStart = () => {
    // Encontrar el primer capítulo no completado
    const firstIncomplete = chapters.find(c => !completedChapters.includes(c.id));
    setCurrentChapter(firstIncomplete?.id || chapters[0].id);
  };

  const handleChapterSelect = (chapterId: number) => {
    setCurrentChapter(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizComplete = (score: number) => {
    if (currentChapter && score >= 3) { // Aprobar con al menos 3 de 4 preguntas
      if (!completedChapters.includes(currentChapter)) {
        setCompletedChapters([...completedChapters, currentChapter]);
        toast.success('¡Capítulo completado!', {
          description: 'Has aprobado la evaluación de este capítulo.',
        });
      }
    }
  };

  const handleBackToHome = () => {
    setCurrentChapter(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Vista de capítulo individual
  if (currentChapter !== null) {
    const chapter = chapters.find(c => c.id === currentChapter);
    if (!chapter) return null;

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation 
          currentChapter={currentChapter}
          onChapterSelect={handleChapterSelect}
          onGoHome={handleBackToHome}
          completedChapters={completedChapters}
        />
        
        <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Botón volver */}
            <button
              onClick={handleBackToHome}
              className="mb-6 text-gray-600 hover:text-gray-900 flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al inicio
            </button>

            <ChapterViewer 
              chapter={chapter}
              onQuizComplete={handleQuizComplete}
            />
          </div>
        </main>

        <Toaster />
      </div>
    );
  }

  // Vista de inicio
  return (
    <div className="min-h-screen">
      <Hero 
        onStart={handleStart}
        onChapterSelect={handleChapterSelect}
        completedChapters={completedChapters}
      />
      <Toaster />
    </div>
  );
}

export default App;

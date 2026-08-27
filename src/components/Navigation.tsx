import { chapters } from '@/data/chapters';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, BookOpen, Home, CheckCircle } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface NavigationProps {
  currentChapter: number;
  onChapterSelect: (chapterId: number) => void;
  onGoHome: () => void;
  completedChapters: number[];
}

export function Navigation({ currentChapter, onChapterSelect, onGoHome, completedChapters }: NavigationProps) {
  const currentIndex = chapters.findIndex(c => c.id === currentChapter);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === chapters.length - 1;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Home */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onGoHome}
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline font-semibold">Inicio</span>
            </Button>
          </div>

          {/* Capítulo actual */}
          <div className="flex-1 flex justify-center">
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">{chapters[currentIndex]?.title}</span>
              <span className="text-gray-400">|</span>
              <span className="truncate max-w-xs">{chapters[currentIndex]?.subtitle}</span>
            </div>
          </div>

          {/* Navegación */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => !isFirst && onChapterSelect(chapters[currentIndex - 1].id)}
              disabled={isFirst}
              className="gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Anterior</span>
            </Button>

            {/* Menú de capítulos */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden sm:inline">Capítulos</span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs font-medium">
                    {currentIndex + 1}/{chapters.length}
                  </span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle>Contenido del Curso</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-2">
                  {chapters.map((chapter, index) => {
                    const isCompleted = completedChapters.includes(chapter.id);
                    const isCurrent = chapter.id === currentChapter;

                    return (
                      <button
                        key={chapter.id}
                        onClick={() => onChapterSelect(chapter.id)}
                        className={`w-full text-left p-4 rounded-lg transition-all ${
                          isCurrent
                            ? 'bg-blue-50 border-2 border-blue-500'
                            : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isCompleted 
                              ? 'bg-green-100 text-green-600' 
                              : isCurrent 
                                ? 'bg-blue-100 text-blue-600'
                                : 'bg-gray-200 text-gray-500'
                          }`}>
                            {isCompleted ? (
                              <CheckCircle className="w-5 h-5" />
                            ) : (
                              <span className="text-sm font-medium">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`font-medium text-sm ${
                              isCurrent ? 'text-blue-900' : 'text-gray-900'
                            }`}>
                              {chapter.title}
                            </p>
                            <p className={`text-sm truncate ${
                              isCurrent ? 'text-blue-700' : 'text-gray-500'
                            }`}>
                              {chapter.subtitle}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>

            <Button
              variant="outline"
              size="sm"
              onClick={() => !isLast && onChapterSelect(chapters[currentIndex + 1].id)}
              disabled={isLast}
              className="gap-1"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="h-1 bg-gray-200">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / chapters.length) * 100}%` }}
        />
      </div>
    </nav>
  );
}

export default Navigation;

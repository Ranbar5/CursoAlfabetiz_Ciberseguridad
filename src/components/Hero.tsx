import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { chapters } from '@/data/chapters';
import { BookOpen, Shield, Cpu, Globe, Cloud, Lock, AlertTriangle, Key, Users, CheckCircle } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
  onChapterSelect: (chapterId: number) => void;
  completedChapters: number[];
}

const chapterIcons = [
  Cpu,
  BookOpen,
  Globe,
  Cloud,
  Shield,
  AlertTriangle,
  Key,
  Users,
  Lock,
];

export function Hero({ onStart, onChapterSelect, completedChapters }: HeroProps) {
  const totalChapters = chapters.length;
  const completedCount = completedChapters.length;
  const progress = Math.round((completedCount / totalChapters) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Curso de Ciberseguridad y Tecnología
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Fundamentos de{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Ciberseguridad
              </span>
              {' '}y Tecnología
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Aprende los conceptos esenciales de tecnología, redes, computación en la nube 
              y seguridad digital de forma práctica y accesible.
            </p>

            {/* Progress Card */}
            {completedCount > 0 && (
              <Card className="max-w-md mx-auto mb-8 bg-white/80 backdrop-blur">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Tu progreso</span>
                    <span className="text-sm font-bold text-blue-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Has completado {completedCount} de {totalChapters} capítulos
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onStart}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                {completedCount > 0 ? 'Continuar aprendiendo' : 'Comenzar curso'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Contenido del Curso
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter, index) => {
            const Icon = chapterIcons[index] || BookOpen;
            const isCompleted = completedChapters.includes(chapter.id);

            return (
              <Card 
                key={chapter.id}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-200"
                onClick={() => onChapterSelect(chapter.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${chapter.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-gray-500">
                          {chapter.title}
                        </span>
                        {isCompleted && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {chapter.subtitle}
                      </h3>
                      <p className="text-sm text-gray-500 mt-2">
                        {chapter.quiz.length} preguntas de evaluación
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-12 text-center">
            ¿Qué aprenderás?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fundamentos Tecnológicos</h3>
              <p className="text-gray-600">
                Comprende cómo funcionan las computadoras, las redes y la comunicación digital.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Cloud className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Computación en la Nube</h3>
              <p className="text-gray-600">
                Aprende a trabajar de forma segura en entornos cloud y colaborativos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Ciberseguridad Práctica</h3>
              <p className="text-gray-600">
                Desarrolla hábitos seguros y protege la información personal y empresarial.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            Curso de Fundamentos de Ciberseguridad y Tecnología
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Aprende a proteger tu entorno digital
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Hero;

import type { Chapter } from '@/data/chapters';
import { Quiz } from './Quiz';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, Info, BookOpen } from 'lucide-react';

interface ChapterViewerProps {
  chapter: Chapter;
  onQuizComplete: (score: number) => void;
}

export function ChapterViewer({ chapter, onQuizComplete }: ChapterViewerProps) {
  const renderContent = (item: Chapter['content'][0], index: number) => {
    switch (item.type) {
      case 'heading':
        return (
          <h2 key={index} className="text-2xl font-bold text-gray-800 mt-8 mb-4">
            {item.content}
          </h2>
        );

      case 'paragraph':
        return (
          <p key={index} className="text-gray-700 leading-relaxed mb-4">
            {item.content}
          </p>
        );

      case 'list':
        return (
          <ul key={index} className="space-y-3 mb-6">
            {item.items?.map((listItem, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <span className="text-gray-700 leading-relaxed">{listItem}</span>
              </li>
            ))}
          </ul>
        );

      case 'highlight':
        return (
          <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-r-lg my-6">
            <p className="text-gray-800 font-medium">{item.content}</p>
          </div>
        );

      case 'analogy':
        return (
          <Card key={index} className="my-6 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-amber-600" />
                <span className="font-semibold text-amber-800">
                  {item.title || 'Analogía'}
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed">{item.content}</p>
            </CardContent>
          </Card>
        );

      case 'note':
        return (
          <div key={index} className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 my-6">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700">{item.content}</p>
            </div>
          </div>
        );

      case 'table':
        return (
          <div key={index} className="overflow-x-auto my-6">
            <Card>
              <CardContent className="p-0">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="text-left p-4 font-semibold text-gray-700">Concepto</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Equivalente Digital</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Explicación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.rows?.map((row, i) => (
                      <tr key={i} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="p-4 text-gray-800 font-medium">{row.concept}</td>
                        <td className="p-4">
                          <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {row.digital}
                          </span>
                        </td>
                        <td className="p-4 text-gray-600">{row.explanation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header del capítulo */}
      <div className={`relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-br ${chapter.color}`}>
        <div className="absolute inset-0 bg-black/20" />
        <img 
          src={chapter.image} 
          alt={chapter.subtitle}
          className="w-full h-64 object-cover opacity-80"
        />
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <span className="text-white/80 text-sm font-medium mb-2">{chapter.title}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{chapter.subtitle}</h1>
        </div>
      </div>

      {/* Contenido del capítulo */}
      <div className="prose prose-lg max-w-none">
        {chapter.content.map((item, index) => renderContent(item, index))}
      </div>

      {/* Sección de evaluación */}
      <div className="mt-12 pt-8 border-t-2 border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Evaluación del Capítulo</h3>
            <p className="text-gray-500 text-sm">Pon a prueba tus conocimientos</p>
          </div>
        </div>
        <Quiz questions={chapter.quiz} onComplete={onQuizComplete} />
      </div>
    </div>
  );
}

export default ChapterViewer;

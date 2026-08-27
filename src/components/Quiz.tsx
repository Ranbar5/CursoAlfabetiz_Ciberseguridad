import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle, Trophy, RotateCcw } from 'lucide-react';
import type { Question } from '@/data/chapters';

interface QuizProps {
  questions: Question[];
  onComplete: (score: number) => void;
}

export function Quiz({ questions, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;

    const correct = selectedAnswer === questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(score + 1);
    }

    setAnswers([...answers, selectedAnswer]);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCompleted(true);
      onComplete(score + (isCorrect ? 0 : 0));
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setCompleted(false);
    setAnswers([]);
  };

  if (completed) {
    const finalScore = score + (isCorrect && currentQuestion === questions.length - 1 && !answers.includes(questions[currentQuestion].correctAnswer) ? 1 : 0);
    const percentage = Math.round((finalScore / questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <Card className="w-full max-w-2xl mx-auto mt-8 border-2">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className={`w-16 h-16 ${passed ? 'text-yellow-500' : 'text-gray-400'}`} />
          </div>
          <CardTitle className="text-2xl">
            {passed ? '¡Felicitaciones!' : '¡Casi lo logras!'}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-4xl font-bold mb-2">
            {percentage}%
          </p>
          <p className="text-gray-600 mb-6">
            Respondiste correctamente {finalScore} de {questions.length} preguntas
          </p>
          <div className={`p-4 rounded-lg mb-6 ${passed ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>
            {passed 
              ? '¡Has aprobado el capítulo! Puedes continuar al siguiente.' 
              : 'Te recomendamos repasar el contenido e intentar nuevamente.'}
          </div>
          <Button onClick={handleRestart} variant="outline" className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Intentar de nuevo
          </Button>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card className="w-full max-w-2xl mx-auto mt-8">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">
            Pregunta {currentQuestion + 1} de {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            Puntuación: {score}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
        <CardTitle className="text-lg mt-4">{question.question}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup 
          key={`question-${currentQuestion}`}
          value={selectedAnswer?.toString() || ""} 
          onValueChange={(value) => !showResult && setSelectedAnswer(parseInt(value))}
          className="space-y-3"
        >
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem 
                value={index.toString()} 
                id={`option-${index}`}
                disabled={showResult}
                className={showResult && index === question.correctAnswer ? 'border-green-500 text-green-500' : ''}
              />
              <Label 
                htmlFor={`option-${index}`}
                className={`flex-1 p-3 rounded-lg border cursor-pointer transition-all ${
                  showResult && index === question.correctAnswer 
                    ? 'bg-green-100 border-green-500' 
                    : showResult && index === selectedAnswer && index !== question.correctAnswer
                    ? 'bg-red-100 border-red-500'
                    : selectedAnswer === index
                    ? 'bg-blue-50 border-blue-500'
                    : 'hover:bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  {showResult && index === question.correctAnswer && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  {option}
                </div>
              </Label>
            </div>
          ))}
        </RadioGroup>

        {showResult && (
          <div className={`mt-6 p-4 rounded-lg ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            <p className="font-semibold mb-1">
              {isCorrect ? '¡Correcto!' : 'Incorrecto'}
            </p>
            <p className="text-sm">{question.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          {!showResult ? (
            <Button 
              onClick={handleCheckAnswer} 
              disabled={selectedAnswer === null}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Verificar respuesta
            </Button>
          ) : (
            <Button 
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {currentQuestion < questions.length - 1 ? 'Siguiente pregunta' : 'Ver resultados'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default Quiz;

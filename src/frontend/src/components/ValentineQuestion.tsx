import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles } from 'lucide-react';

interface ValentineQuestionProps {
  onAccept: () => void;
}

export default function ValentineQuestion({ onAccept }: ValentineQuestionProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [hoverCount, setHoverCount] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = (e?: React.MouseEvent | React.TouchEvent | React.PointerEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries
    const maxX = container.width - button.width - 40;
    const maxY = container.height - button.height - 40;

    // Generate random position
    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setNoButtonPosition({ x: newX, y: newY });
    setHoverCount((prev) => prev + 1);
    
    // Make Yes button bigger with each attempt
    setYesButtonSize((prev) => Math.min(prev + 0.15, 2));
  };

  // Reset position on mount
  useEffect(() => {
    setNoButtonPosition({ x: 0, y: 0 });
  }, []);

  const encouragementMessages = [
    "Amna, will you be my Valentine?",
    "Are you sure? 🥺",
    "Please? Pretty please? 💕",
    "Think about it... 💭",
    "You know you want to! 😊",
    "Come on, say yes! 💖",
    "I'll be sad... 😢",
    "Just click Yes! ✨"
  ];

  const currentMessage = encouragementMessages[Math.min(hoverCount, encouragementMessages.length - 1)];

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <div className="text-center space-y-8 px-4">
        {/* Floating hearts animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-pink-300 animate-float opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
              size={20 + Math.random() * 20}
            />
          ))}
        </div>

        {/* Main question */}
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-heartbeat" />
              <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-pink-400 animate-spin-slow" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-rose-600 mb-4 animate-fade-in font-cursive">
            {currentMessage}
          </h1>

          <p className="text-lg md:text-xl text-rose-400 animate-fade-in-delay">
            Choose wisely... 💝
          </p>
        </div>

        {/* Buttons */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 min-h-[120px]">
          <Button
            onClick={onAccept}
            size="lg"
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xl px-12 py-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-bounce-subtle"
            style={{
              transform: `scale(${yesButtonSize})`,
              transition: 'transform 0.3s ease-in-out',
            }}
          >
            <Heart className="w-6 h-6 mr-2 fill-white" />
            Yes! 💕
          </Button>

          <Button
            ref={noButtonRef}
            variant="outline"
            size="lg"
            onMouseEnter={moveNoButton}
            onMouseMove={moveNoButton}
            onTouchStart={moveNoButton}
            onPointerDown={moveNoButton}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              moveNoButton(e);
            }}
            className="border-2 border-rose-300 text-rose-500 hover:bg-rose-50 font-semibold text-lg px-8 py-6 rounded-full transition-all duration-200 absolute touch-none select-none"
            style={{
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            No
          </Button>
        </div>

        {hoverCount > 0 && (
          <p className="text-rose-400 text-sm animate-fade-in mt-4">
            The "No" button is shy... maybe try the "Yes" button instead? 😉
          </p>
        )}
      </div>
    </div>
  );
}

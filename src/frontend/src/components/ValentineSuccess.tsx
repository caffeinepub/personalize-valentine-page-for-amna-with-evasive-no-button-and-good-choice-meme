import { Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ValentineSuccess() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div className="relative w-full max-w-3xl mx-auto px-4">
      {/* Confetti hearts */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-rose-400 animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${2 + Math.random()}s`,
              }}
              size={15 + Math.random() * 25}
            />
          ))}
        </div>
      )}

      <div className="text-center space-y-8 animate-scale-in">
        {/* Success message */}
        <div className="relative">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-heartbeat-fast" />
              <Sparkles className="absolute -top-3 -right-3 w-10 h-10 text-pink-400 animate-spin-slow" />
              <Sparkles className="absolute -bottom-3 -left-3 w-10 h-10 text-rose-400 animate-spin-slow" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-rose-600 mb-6 font-cursive">
            Good choice ❤️
          </h1>

          <p className="text-xl md:text-2xl text-rose-400 mb-8">
            I knew you'd say yes! 💕
          </p>
        </div>

        {/* Romantic meme image */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-rose-200 transform hover:scale-105 transition-transform duration-300">
            <img
              src="/assets/generated/good-choice-meme.dim_800x600.jpg"
              alt="Good choice celebration"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Additional message */}
        <div className="flex items-center justify-center gap-2 text-rose-500 text-lg animate-pulse">
          <Heart className="w-5 h-5 fill-rose-500" />
          <span className="font-semibold">Happy Valentine's Day!</span>
          <Heart className="w-5 h-5 fill-rose-500" />
        </div>
      </div>
    </div>
  );
}

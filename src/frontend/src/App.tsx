import { useState } from 'react';
import { Heart } from 'lucide-react';
import ValentineQuestion from '@/components/ValentineQuestion';
import ValentineSuccess from '@/components/ValentineSuccess';

function App() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex flex-col">
      <main className="flex-1 flex items-center justify-center p-4">
        {!accepted ? (
          <ValentineQuestion onAccept={() => setAccepted(true)} />
        ) : (
          <ValentineSuccess />
        )}
      </main>

      <footer className="py-6 text-center text-sm text-rose-400">
        <p className="flex items-center justify-center gap-1">
          © {new Date().getFullYear()}. Built with <Heart className="w-4 h-4 fill-rose-400 text-rose-400 animate-pulse" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'valentine-app')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-500 hover:text-rose-600 transition-colors font-medium"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;

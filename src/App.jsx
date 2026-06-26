import React, { useState } from 'react';
import { RotateCcw, User } from 'lucide-react';
import {
  ScreenCover, ScreenSapaan, ScreenTujuan, ScreenPemantik,
  ScreenCeritaSatu, ScreenCeritaDua, ScreenKonflik, ScreenSolusi,
  ScreenMateri, ScreenAktivitas, ScreenKuis, ScreenGameDrag,
  ScreenRodaKreatif, ScreenRefleksi, ScreenPenutup, ScreenDeveloper
} from './components/ScreenComponents';

function App() {
  const [currentScreen, setCurrentScreen] = useState(1);

  // Shared states for keeping progress
  const [opinion, setOpinion] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [quizScore, setQuizScore] = useState(null);
  const [wheelData, setWheelData] = useState(null);
  const [reflection, setReflection] = useState(null);
  const [gameCompleted, setGameCompleted] = useState(false);

  // Navigation handlers
  const handleNext = () => {
    if (currentScreen < 16) {
      setCurrentScreen(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (currentScreen > 1) {
      setCurrentScreen(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleRestart = () => {
    setCurrentScreen(1);
    setOpinion("");
    setRecipe(null);
    setQuizScore(null);
    setWheelData(null);
    setReflection(null);
    setGameCompleted(false);
    window.scrollTo(0, 0);
  };

  // Render correct screen component
  const renderScreen = () => {
    switch (currentScreen) {
      case 1:
        return <ScreenCover onNext={handleNext} />;
      case 2:
        return <ScreenSapaan />;
      case 3:
        return <ScreenTujuan />;
      case 4:
        return (
          <ScreenPemantik 
            savedOpinion={opinion} 
            onSaveOpinion={setOpinion} 
          />
        );
      case 5:
        return <ScreenCeritaSatu />;
      case 6:
        return <ScreenCeritaDua />;
      case 7:
        return <ScreenKonflik />;
      case 8:
        return <ScreenSolusi />;
      case 9:
        return <ScreenMateri />;
      case 10:
        return (
          <ScreenAktivitas 
            savedRecipe={recipe} 
            onSaveRecipe={setRecipe} 
          />
        );
      case 11:
        return (
          <ScreenKuis 
            savedScore={quizScore} 
            onSaveScore={setQuizScore} 
          />
        );
      case 12:
        return (
          <ScreenGameDrag 
            savedGameCompleted={gameCompleted} 
            onSaveGameCompleted={setGameCompleted} 
          />
        );
      case 13:
        return (
          <ScreenRodaKreatif 
            savedWheelData={wheelData} 
            onSaveWheelData={setWheelData} 
          />
        );
      case 14:
        return (
          <ScreenRefleksi 
            savedReflection={reflection} 
            onSaveReflection={setReflection} 
          />
        );
      case 15:
        return <ScreenPenutup />;
      case 16:
        return <ScreenDeveloper />;
      default:
        return <ScreenCover onNext={handleNext} />;
    }
  };

  return (
    <div className="app-container">
      {/* Top Navbar matching screenshot 1 */}
      <header className="header-nav">
        <h1 className="header-title">Dapur Belajar Bu Ayu</h1>
        
        {currentScreen > 1 && (
          <div className="progress-container-top">
            <span className="progress-text">{currentScreen}/16</span>
            <div className="progress-bar-top">
              <div 
                className="progress-fill-top" 
                style={{ width: `${(currentScreen / 16) * 100}%` }}
              />
            </div>
          </div>
        )}

        <div className="profile-circle-header">
          <User size={16} />
        </div>
      </header>

      {/* Main Educational Workspace */}
      <main className="flex-grow-1" style={{ padding: '8px 0' }}>
        {renderScreen()}
      </main>

      {/* Responsive Footer Navigation matching screenshot 1 */}
      <footer className="footer-nav">
        <div>
          {currentScreen > 1 ? (
            <button 
              onClick={handlePrev}
              className="btn-nav-prev"
            >
              ← Sebelumnya
            </button>
          ) : (
            <div style={{ width: '96px' }}></div> // Empty space placeholder
          )}
        </div>

        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.8, textAlign: 'center' }}>
          {currentScreen <= 7 ? "© 2026 Dapur Belajar Bu Ayu - Paket C Indonesia" : "Modul: Pengolahan Singkong"}
        </div>

        <div>
          {currentScreen < 16 ? (
            currentScreen > 1 && (
              <button 
                onClick={handleNext}
                className="btn-nav-next"
              >
                Selanjutnya →
              </button>
            )
          ) : (
            <button 
              onClick={handleRestart}
              className="btn-nav-next"
              style={{ backgroundColor: 'var(--color-interactive)' }}
            >
              Mulai Dari Awal ↺
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

export default App;

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Upload, Film, Music, Zap, RefreshCw, Tv, Video, AlertCircle, ExternalLink, Star, Filter, AlertTriangle, Bookmark, Monitor, Sun, Moon, Ghost, Plane, Cloud, Skull, Flame } from 'lucide-react';

// --- CUSTOM ANIMATIONS (Injected Styles) ---
const CustomStyles = () => (
  <style>{`
    @keyframes fly-diagonal {
      0% { transform: translate(-20vw, -20vh) rotate(135deg); opacity: 0; }
      5% { opacity: 0.8; }
      95% { opacity: 0.8; }
      100% { transform: translate(120vw, 120vh) rotate(135deg); opacity: 0; }
    }
    @keyframes fly-diagonal-2 {
      0% { transform: translate(-25vw, -15vh) rotate(140deg); opacity: 0; }
      5% { opacity: 0.6; }
      95% { opacity: 0.6; }
      100% { transform: translate(125vw, 115vh) rotate(140deg); opacity: 0; }
    }
    @keyframes explosion-pulse {
      0%, 100% { transform: scale(1); opacity: 0.3; }
      50% { transform: scale(1.3); opacity: 0.7; }
    }
    @keyframes float-ghost {
      0%, 100% { transform: translateY(0) translateX(0) scale(1) rotate(-5deg); opacity: 0.15; }
      33% { transform: translateY(-30px) translateX(20px) scale(1.15) rotate(5deg); opacity: 0.4; }
      66% { transform: translateY(-15px) translateX(-25px) scale(0.95) rotate(-8deg); opacity: 0.25; }
    }
    @keyframes blood-drip {
      0% { transform: translateY(-100%); opacity: 0; }
      10% { opacity: 0.8; }
      90% { opacity: 0.8; }
      100% { transform: translateY(100vh); opacity: 0; }
    }
    @keyframes shake-intense {
      0%, 100% { transform: translate(0, 0) rotate(0deg); }
      10% { transform: translate(-3px, 2px) rotate(-0.5deg); }
      20% { transform: translate(3px, -2px) rotate(0.5deg); }
      30% { transform: translate(-2px, -3px) rotate(-0.3deg); }
      40% { transform: translate(2px, 3px) rotate(0.3deg); }
      50% { transform: translate(-3px, 1px) rotate(-0.4deg); }
      60% { transform: translate(3px, -1px) rotate(0.4deg); }
      70% { transform: translate(-1px, -2px) rotate(-0.2deg); }
      80% { transform: translate(1px, 2px) rotate(0.2deg); }
      90% { transform: translate(-2px, 1px) rotate(-0.3deg); }
    }
    @keyframes glitch {
      0%, 100% { transform: translate(0); opacity: 1; }
      33% { transform: translate(-2px, 2px); opacity: 0.8; }
      66% { transform: translate(2px, -2px); opacity: 0.9; }
    }
    @keyframes neon-pulse {
      0%, 100% { text-shadow: 0 0 10px currentColor, 0 0 20px currentColor; }
      50% { text-shadow: 0 0 20px currentColor, 0 0 40px currentColor, 0 0 60px currentColor; }
    }
    @keyframes float-cloud {
      0% { transform: translateX(-20px); }
      100% { transform: translateX(20px); }
    }
    @keyframes sun-rays {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes smoke-rise {
      0% { transform: translateY(100%) scale(0.8); opacity: 0; }
      50% { opacity: 0.3; }
      100% { transform: translateY(-100%) scale(1.5); opacity: 0; }
    }
    .theme-action-plane { animation: fly-diagonal 4s linear infinite; }
    .theme-action-plane-2 { animation: fly-diagonal-2 5s linear infinite; animation-delay: 2s; }
    .theme-horror-ghost { animation: float-ghost 8s ease-in-out infinite; }
    .theme-horror-ghost-2 { animation: float-ghost 10s ease-in-out infinite; animation-delay: 4s; }
    .theme-horror-blood { animation: blood-drip 8s linear infinite; }
    .theme-adrenaline-shake { animation: shake-intense 0.3s linear infinite; }
    .theme-adrenaline-glitch { animation: glitch 0.2s infinite; }
    .theme-happy-sun { animation: sun-rays 30s linear infinite; }
    .theme-happy-cloud { animation: float-cloud 4s ease-in-out infinite alternate; }
    .theme-action-smoke { animation: smoke-rise 6s linear infinite; }
    .theme-action-explosion { animation: explosion-pulse 2s ease-in-out infinite; }
    .theme-neon-pulse { animation: neon-pulse 2s ease-in-out infinite; }
  `}</style>
);

// --- DATABASE ---
const MOVIE_DATABASE = [
  { title: "The Dark Knight", year: 2008, genres: ["Action", "Crime"], moods: ["Intense", "Dark"], rating: 9.0, desc: "Batman faces his greatest psychological test against the Joker." },
  { title: "Mad Max: Fury Road", year: 2015, genres: ["Action", "Sci-Fi"], moods: ["Adrenaline", "Visual"], rating: 8.1, desc: "A high-octane chase through a post-apocalyptic wasteland." },
  { title: "Top Gun: Maverick", year: 2022, genres: ["Action", "Drama"], moods: ["Action", "Feel-Good"], rating: 8.3, desc: "After thirty years, Maverick is still pushing the envelope as a top naval aviator." },
  { title: "Superbad", year: 2007, genres: ["Comedy"], moods: ["Funny", "Chill"], rating: 7.6, desc: "Two co-dependent high school seniors deal with separation anxiety." },
  { title: "The Hangover", year: 2009, genres: ["Comedy"], moods: ["Funny", "Raunchy"], rating: 7.7, desc: "Three buddies wake up from a bachelor party in Las Vegas." },
  { title: "The Godfather", year: 1972, genres: ["Drama", "Crime"], moods: ["Serious", "Epic"], rating: 9.2, desc: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son." },
  { title: "Hereditary", year: 2018, genres: ["Horror", "Drama"], moods: ["Disturbing", "Dark", "Horror"], rating: 7.3, desc: "A grieving family is haunted by tragic and disturbing occurrences." },
  { title: "A Quiet Place", year: 2018, genres: ["Horror", "Sci-Fi"], moods: ["Tense", "Horror"], rating: 7.5, desc: "A family must live their lives in silence while hiding from creatures that hunt by sound." },
  { title: "Spirited Away", year: 2001, genres: ["Animation", "Adventure"], moods: ["Magical", "Chill"], rating: 8.6, desc: "A sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits." },
  { title: "Inception", year: 2010, genres: ["Sci-Fi", "Action"], moods: ["Mind-Bending", "Intense"], rating: 8.8, desc: "A thief who steals corporate secrets through the use of dream-sharing technology." },
];

const ALL_GENRES = ["Action", "Comedy", "Drama", "Sci-Fi", "Horror", "Animation", "Thriller"];
const ALL_MOODS = ["Chill", "Adrenaline", "Horror", "Action", "Mind-Bending", "Funny", "Dark", "Feel-Good"];

// --- IMMERSIVE BACKGROUND COMPONENT ---
const ActiveThemeBackground = ({ theme }) => {
  switch (theme) {
    case 'horror':
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute inset-0 bg-black transition-colors duration-1000"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-950 via-black to-black opacity-90"></div>
          
          {/* Primary Ghost */}
          <div className="absolute top-20 right-20 theme-horror-ghost opacity-50">
            <Ghost size={300} className="text-red-900/20 blur-sm" />
          </div>
          {/* Secondary Ghost */}
          <div className="absolute bottom-40 left-20 theme-horror-ghost-2 opacity-30">
            <Ghost size={200} className="text-red-950/40 blur-md" />
          </div>

          {/* Blood Drip Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-[20%] w-px h-full bg-gradient-to-b from-red-900/50 to-transparent theme-horror-blood" style={{ animationDuration: '4s' }}></div>
            <div className="absolute top-0 right-[30%] w-[2px] h-full bg-gradient-to-b from-red-900/40 to-transparent theme-horror-blood" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-0 left-[60%] w-[3px] h-full bg-gradient-to-b from-red-800/30 to-transparent theme-horror-blood" style={{ animationDelay: '2.5s' }}></div>
          </div>

          <div className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-overlay"></div>
          <div className="absolute bottom-10 left-10 animate-pulse duration-[4000ms]">
             <Skull size={120} className="text-red-900/20 rotate-12" />
          </div>
        </div>
      );
    case 'action':
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute inset-0 bg-slate-900 transition-colors duration-1000"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-slate-900 to-red-900/40"></div>
          
          {/* Fighter Jet 1 */}
          <div className="absolute theme-action-plane z-0">
             <Plane size={180} className="text-slate-800 fill-slate-900 rotate-180 drop-shadow-2xl" />
             <div className="absolute top-1/2 left-0 w-32 h-2 bg-orange-500 blur-xl"></div>
          </div>
          {/* Fighter Jet 2 */}
          <div className="absolute theme-action-plane-2 z-0">
             <Plane size={120} className="text-slate-700 fill-slate-800 rotate-180 drop-shadow-xl" />
             <div className="absolute top-1/2 left-0 w-24 h-1 bg-red-500 blur-lg"></div>
          </div>

          {/* Rising Smoke/Explosions */}
          <div className="absolute bottom-0 left-[20%] w-40 h-40 bg-orange-600/10 rounded-full blur-3xl theme-action-smoke"></div>
          <div className="absolute bottom-0 right-[30%] w-60 h-60 bg-red-600/10 rounded-full blur-3xl theme-action-smoke" style={{ animationDelay: '2s' }}></div>

          <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-orange-900/50 to-transparent theme-action-explosion"></div>
        </div>
      );
    case 'adrenaline':
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-slate-950">
          <div className="absolute inset-0 theme-adrenaline-shake opacity-80">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl mix-blend-screen"></div>
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl mix-blend-screen"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
             <Zap size={800} className="text-fuchsia-500 theme-adrenaline-glitch" />
          </div>
        </div>
      );
    case 'happy':
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-sky-950">
          <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 to-slate-900"></div>
          <div className="absolute -top-20 -right-20 theme-happy-sun opacity-80">
             <Sun size={400} className="text-yellow-500/20" />
          </div>
          <div className="absolute top-40 left-20 theme-happy-cloud opacity-30">
             <Cloud size={100} className="text-white" />
          </div>
          <div className="absolute bottom-40 right-40 theme-happy-cloud opacity-20" style={{ animationDelay: '-2s' }}>
             <Cloud size={150} className="text-white" />
          </div>
        </div>
      );
    default:
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-slate-900">
           <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[100px] animate-pulse duration-[10s]"></div>
           <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-900/20 rounded-full blur-[100px] animate-pulse duration-[8s]"></div>
        </div>
      );
  }
};

export default function MediaStation() {
  const [activeTab, setActiveTab] = useState('picker'); 
  const [bgTheme, setBgTheme] = useState('default');

  // --- THEME STYLE GENERATOR ---
  const getThemeStyles = () => {
    switch(bgTheme) {
      case 'horror': return {
        nav: "bg-red-950/90 border-red-900/50 shadow-[0_0_30px_rgba(220,38,38,0.2)]",
        navBtnActive: "bg-red-900 text-white border border-red-700 shadow-[0_0_15px_rgba(220,38,38,0.8)] font-serif tracking-widest rounded-sm",
        navBtnInactive: "text-red-500 hover:text-red-300 hover:bg-red-950/50 font-serif",
        primaryBtn: "bg-red-950 hover:bg-black border border-red-600 text-red-100 shadow-[0_0_20px_rgba(185,28,28,0.6)] font-serif tracking-widest uppercase rounded-sm",
        secondaryBtn: "bg-black/80 border-red-900/30 text-red-500 hover:border-red-600 hover:text-red-200 hover:shadow-[0_0_15px_red] font-serif rounded-sm",
        accentText: "text-red-600",
        container: "bg-black/60 border-red-900/30 shadow-red-900/20",
        card: "bg-black/80 border-red-900/50 hover:border-red-600 shadow-[0_0_10px_rgba(153,27,27,0.3)] rounded-sm",
        icon: "text-red-600",
        uploadBox: "border-red-900/50 bg-black/40 hover:bg-red-950/20",
        logo: "text-red-600 font-serif"
      };
      case 'action': return {
        nav: "bg-slate-900/90 border-orange-500/30",
        navBtnActive: "bg-gradient-to-r from-orange-600 to-red-600 text-white skew-x-[-12deg] border-r-4 border-orange-400 shadow-xl",
        navBtnInactive: "text-slate-400 hover:text-white hover:bg-slate-800 skew-x-[-12deg]",
        primaryBtn: "bg-gradient-to-r from-orange-600 to-red-700 hover:from-orange-500 hover:to-red-600 text-white transform skew-x-[-12deg] border-2 border-transparent hover:border-orange-300 shadow-lg shadow-orange-900/50 uppercase font-black italic",
        secondaryBtn: "bg-slate-800 border-slate-600 text-slate-300 hover:bg-orange-600/20 hover:border-orange-500 hover:text-orange-400 transform skew-x-[-12deg] font-bold italic",
        accentText: "text-orange-500",
        container: "bg-slate-900/60 border-orange-500/20 skew-x-[-2deg]",
        card: "bg-slate-900/90 border-orange-500/20 hover:border-orange-500 hover:skew-x-[-2deg] transition-transform duration-200 rounded-none",
        icon: "text-orange-500",
        uploadBox: "border-orange-500/30 bg-slate-900/40 skew-x-[-2deg]",
        logo: "text-orange-500 italic font-black"
      };
      case 'happy': return {
        nav: "bg-sky-900/80 border-sky-400/30 backdrop-blur-xl",
        navBtnActive: "bg-sky-400 text-white rounded-full shadow-[0_0_20px_rgba(56,189,248,0.5)] font-bold",
        navBtnInactive: "text-sky-300 hover:text-white hover:bg-sky-800/50 rounded-full",
        primaryBtn: "bg-gradient-to-r from-sky-400 to-teal-400 hover:scale-105 text-white rounded-full shadow-lg shadow-sky-400/30 font-bold tracking-tight",
        secondaryBtn: "bg-sky-900/40 border-sky-300/30 text-sky-200 hover:bg-sky-500/20 hover:text-white hover:border-sky-300 rounded-full",
        accentText: "text-sky-400",
        container: "bg-sky-900/40 border-sky-400/20 rounded-[2rem]",
        card: "bg-sky-900/60 border-sky-400/30 hover:border-sky-300 hover:-translate-y-2 rounded-[2rem] shadow-lg",
        icon: "text-yellow-400",
        uploadBox: "border-sky-400/30 bg-sky-900/20 rounded-[3rem]",
        logo: "text-sky-400 font-bold"
      };
      case 'adrenaline': return {
        nav: "bg-slate-950/90 border-fuchsia-500/50",
        navBtnActive: "bg-fuchsia-600 text-white border border-fuchsia-400 shadow-[0_0_20px_rgba(192,38,211,0.8)]",
        navBtnInactive: "text-fuchsia-600 hover:text-fuchsia-300 font-mono",
        primaryBtn: "bg-fuchsia-700 hover:bg-fuchsia-600 text-white border-2 border-fuchsia-400 shadow-[0_0_30px_fuchsia] animate-pulse font-mono tracking-tighter uppercase",
        secondaryBtn: "bg-slate-900 border-fuchsia-800 text-fuchsia-500 hover:text-fuchsia-200 hover:border-fuchsia-400 hover:shadow-[0_0_10px_fuchsia] font-mono",
        accentText: "text-fuchsia-500",
        container: "bg-slate-950/80 border-fuchsia-500/30 shadow-[0_0_30px_rgba(192,38,211,0.1)]",
        card: "bg-slate-950/80 border-fuchsia-500/50 hover:border-fuchsia-400 hover:shadow-[0_0_30px_rgba(192,38,211,0.3)] rounded-lg",
        icon: "text-yellow-400",
        uploadBox: "border-fuchsia-500/50 bg-slate-900/50 hover:shadow-[0_0_20px_fuchsia] transition-shadow",
        logo: "text-fuchsia-500 font-mono tracking-tighter"
      };
      default: return {
        nav: "bg-slate-950/80 border-slate-800/50",
        navBtnActive: "bg-orange-600 text-white shadow-lg rounded-md",
        navBtnInactive: "text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-md",
        primaryBtn: "bg-gradient-to-r from-orange-600 to-red-600 text-white hover:shadow-orange-500/40 hover:scale-105 shadow-xl rounded-2xl font-bold",
        secondaryBtn: "bg-slate-800/50 border-slate-600 text-slate-400 hover:border-slate-400 hover:text-white rounded-lg font-medium",
        accentText: "text-orange-500",
        container: "bg-slate-900/60 border-white/10 rounded-3xl",
        card: "bg-slate-900/80 border-white/10 hover:border-orange-500/50 hover:-translate-y-1 rounded-xl",
        icon: "text-orange-500",
        uploadBox: "border-slate-800/50 bg-slate-900/30 rounded-[2rem]",
        logo: "text-orange-500 font-bold"
      };
    }
  };

  const styles = getThemeStyles();

  return (
    <div className="flex flex-col h-screen bg-transparent text-slate-100 font-sans overflow-hidden relative transition-all duration-500">
      <CustomStyles />
      <ActiveThemeBackground theme={bgTheme} />

      {/* Header */}
      <header className={`${styles.nav} p-4 flex items-center justify-between shrink-0 z-20 relative transition-all duration-500`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 flex items-center justify-center group ${styles.navBtnActive} !p-0 !bg-none !shadow-none`}>
             <div className={`w-full h-full flex items-center justify-center ${bgTheme === 'happy' ? 'bg-gradient-to-br from-sky-400 to-teal-500 rounded-full' : bgTheme === 'horror' ? 'bg-red-900 rounded-sm' : bgTheme === 'action' ? 'bg-gradient-to-br from-orange-500 to-red-600 skew-x-[-10deg]' : 'bg-gradient-to-br from-orange-500 to-red-600 rounded-xl'}`}>
                <Play fill="white" className="text-white w-5 h-5 ml-1 group-hover:scale-110 transition-transform" />
             </div>
          </div>
          <h1 className={`text-2xl tracking-tight ${bgTheme === 'horror' ? 'font-serif' : 'font-bold'} text-white`}>Media<span className={styles.logo}>Station</span></h1>
        </div>
        
        <nav className="flex gap-2">
          <button 
            onClick={() => setActiveTab('picker')}
            className={`px-5 py-2 flex items-center gap-2 transition-all duration-300 ${activeTab === 'picker' ? styles.navBtnActive : styles.navBtnInactive}`}
          >
            <Zap size={16} />
            <span className="hidden sm:inline">Cinema Guru</span>
          </button>
          <button 
            onClick={() => setActiveTab('player')}
            className={`px-5 py-2 flex items-center gap-2 transition-all duration-300 ${activeTab === 'player' ? styles.navBtnActive : styles.navBtnInactive}`}
          >
            <Film size={16} />
            <span className="hidden sm:inline">Universal Player</span>
          </button>
        </nav>
      </header>

      <main className="flex-1 overflow-hidden relative z-10">
        {activeTab === 'picker' ? <MoviePicker onThemeChange={setBgTheme} styles={styles} /> : <MediaPlayer styles={styles} />}
      </main>
    </div>
  );
}

// --- Sub-Component: Movie Picker ---
function MoviePicker({ onThemeChange, styles }) {
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedMoods, setSelectedMoods] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showWatchlist, setShowWatchlist] = useState(false);

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) setList(list.filter(i => i !== item));
    else setList([...list, item]);
    if (recommendations.length > 0) setRecommendations([]);
  };

  const toggleMood = (mood) => {
    let newMoods;
    if (selectedMoods.includes(mood)) newMoods = selectedMoods.filter(m => m !== mood);
    else newMoods = [...selectedMoods, mood];
    
    setSelectedMoods(newMoods);
    if (recommendations.length > 0) setRecommendations([]);

    // --- THEME LOGIC ---
    if (newMoods.includes('Adrenaline')) onThemeChange('adrenaline');
    else if (newMoods.some(m => ['Horror', 'Dark', 'Disturbing'].includes(m))) onThemeChange('horror');
    else if (newMoods.some(m => ['Action', 'Violent'].includes(m))) onThemeChange('action');
    else if (newMoods.some(m => ['Chill', 'Happy', 'Feel-Good', 'Funny'].includes(m))) onThemeChange('happy');
    else onThemeChange('default');
  };

  const toggleWatchlist = (movie) => {
    if (watchlist.some(m => m.title === movie.title)) setWatchlist(watchlist.filter(m => m.title !== movie.title));
    else setWatchlist([...watchlist, movie]);
  };

  const handleFindMovies = () => {
    if (selectedGenres.length === 0 && selectedMoods.length === 0) return;
    setIsSearching(true);
    setRecommendations([]);
    setShowWatchlist(false);

    setTimeout(() => {
      let relevantMovies = MOVIE_DATABASE.map(movie => {
        let score = 0;
        score += movie.genres.filter(g => selectedGenres.includes(g)).length * 10;
        score += movie.moods ? movie.moods.filter(m => selectedMoods.includes(m)).length * 15 : 0;
        score += movie.rating;
        return { ...movie, score };
      });
      relevantMovies = relevantMovies.filter(m => m.score > 0);
      relevantMovies.sort((a, b) => b.score - a.score);
      setRecommendations(relevantMovies.slice(0, 8));
      setIsSearching(false);
    }, 600);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
        <div className="max-w-6xl mx-auto w-full space-y-8">
          
          {/* Controls Container */}
          <div className={`${styles.container} p-8 border shadow-2xl backdrop-blur-md relative overflow-hidden transition-all duration-500 z-20`}>
            <div className="absolute top-4 right-4">
               <button onClick={() => setShowWatchlist(!showWatchlist)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${showWatchlist ? styles.navBtnActive : 'bg-white/5 text-slate-300 hover:text-white'}`}>
                 <Bookmark size={16} fill={showWatchlist ? "currentColor" : "none"} /> Watchlist ({watchlist.length})
               </button>
            </div>

            <div className="text-center space-y-2 mb-8">
              <h2 className={`text-3xl sm:text-4xl font-bold text-white drop-shadow-md ${styles.logo.includes('serif') ? 'font-serif' : ''}`}>What's the Vibe?</h2>
              <p className="text-slate-300 drop-shadow">Mix genres and moods to transform your experience.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-2">Select Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {ALL_GENRES.map(genre => (
                    <button key={genre} onClick={() => toggleSelection(genre, selectedGenres, setSelectedGenres)} className={`px-4 py-2 text-sm transition-all border ${selectedGenres.includes(genre) ? styles.navBtnActive : styles.secondaryBtn}`}>
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className={`${styles.accentText} uppercase text-xs font-bold tracking-wider mb-2 flex items-center gap-2`}><Sun size={12}/> Select Mood (Changes Theme!)</h3>
                <div className="flex flex-wrap gap-2">
                  {ALL_MOODS.map(mood => (
                    <button key={mood} onClick={() => toggleMood(mood)} className={`px-4 py-2 text-sm transition-all border ${selectedMoods.includes(mood) ? styles.navBtnActive : styles.secondaryBtn}`}>
                      {mood}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button disabled={(selectedGenres.length === 0 && selectedMoods.length === 0) || isSearching} onClick={handleFindMovies} className={`flex items-center gap-3 px-10 py-4 text-lg transition-all ${ (selectedGenres.length === 0 && selectedMoods.length === 0) ? 'bg-white/10 text-slate-500 cursor-not-allowed border border-white/5' : styles.primaryBtn }`}>
                {isSearching ? <RefreshCw className="animate-spin" size={20} /> : <Zap size={20} fill="currentColor" />}
                {isSearching ? "Curating..." : "Find Movies"}
              </button>
            </div>
          </div>

          {/* Results */}
          {(showWatchlist || recommendations.length > 0) && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 pb-12 z-20 relative">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2 mb-6 px-2 drop-shadow-md">
                {showWatchlist ? <Bookmark className={styles.icon} /> : <Star className="text-yellow-500 fill-yellow-500" />}
                {showWatchlist ? "Your Watchlist" : "Top Recommendations"}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {(showWatchlist ? watchlist : recommendations).map((movie) => (
                  <div key={movie.title} className={`${styles.card} p-5 border transition-all duration-300 flex flex-col gap-3 group relative overflow-hidden`}>
                    <div className="flex justify-between items-start relative z-10">
                      <div>
                        <h4 className="text-lg font-bold text-white leading-tight">{movie.title}</h4>
                        <span className="text-xs text-slate-400 font-mono mt-1 block">{movie.year}</span>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="bg-black/50 px-2 py-1 rounded text-xs font-bold text-yellow-500 flex items-center gap-1"><Star size={10} fill="currentColor" /> {movie.rating}</div>
                        <button onClick={() => toggleWatchlist(movie)} className={`p-1.5 rounded-full transition-colors ${watchlist.some(m => m.title === movie.title) ? styles.accentText : 'text-slate-500 hover:text-slate-300'}`}>
                          <Bookmark size={16} fill={watchlist.some(m => m.title === movie.title) ? "currentColor" : "none"}/>
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wider font-semibold relative z-10">
                      {movie.genres.slice(0, 2).map(g => <span key={g} className="text-slate-400">{g}</span>)}
                      {movie.moods && movie.moods.map(m => <span key={m} className={`${styles.accentText} opacity-80`}>{m}</span>)}
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed flex-1 relative z-10">{movie.desc}</p>
                    <div className="mt-2 pt-4 border-t border-white/10 relative z-10">
                      <a href={`https://www.justwatch.com/us/search?q=${encodeURIComponent(movie.title)}`} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 w-full bg-white/10 hover:${styles.accentText} text-white py-2 rounded-lg transition-all text-xs font-bold uppercase tracking-wide hover:bg-white/20`}>
                        <Tv size={14} /> Stream Now <ExternalLink size={10} className="opacity-50" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Sub-Component: Media Player ---
function MediaPlayer({ styles }) {
  const [mediaSrc, setMediaSrc] = useState(null);
  const [mediaType, setMediaType] = useState('video');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true); 

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!mediaSrc || !videoRef.current) return;
      switch(e.code) {
        case 'Space':
          e.preventDefault();
          if (videoRef.current.paused) { videoRef.current.play(); setIsPlaying(true); } 
          else { videoRef.current.pause(); setIsPlaying(false); }
          break;
        case 'ArrowRight': e.preventDefault(); videoRef.current.currentTime += 5; break;
        case 'ArrowLeft': e.preventDefault(); videoRef.current.currentTime -= 5; break;
        case 'KeyF': 
          if (document.fullscreenElement) document.exitFullscreen(); 
          else videoRef.current.requestFullscreen();
          break;
        default: break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mediaSrc]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) loadFile(file);
  };

  const loadFile = (file) => {
    setError(null);
    const url = URL.createObjectURL(file);
    let type = 'video';
    if (file.type.startsWith('audio')) type = 'audio';
    setMediaType(type);
    setMediaSrc(url);
    setFileName(file.name);
    setIsPlaying(true);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) loadFile(file);
  };

  const handleMediaError = (e) => {
    const code = e.target.error ? e.target.error.code : 0;
    if (code === 4 || code === 3) {
      setError(
        <span className="block">
          <strong>Playback Error:</strong> Browser cannot natively play this format.
          <br/><span className="text-xs font-normal opacity-70 mt-1 block">(Try converting MKV/AVI to MP4, or check if audio is EAC3)</span>
        </span>
      );
    }
  };

  return (
    <div className="h-full flex flex-col bg-black relative group/player" onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {!mediaSrc ? (
          <div className={`text-center space-y-8 p-12 border-2 border-dashed ${styles.uploadBox} m-8 transition-colors max-w-2xl w-full z-20`}>
            <div className={`w-28 h-28 bg-gradient-to-b from-slate-800 to-slate-900 rounded-full flex items-center justify-center mx-auto shadow-2xl border border-slate-700/50`}>
              <Upload className={`w-12 h-12 ${styles.icon.includes('text') ? styles.icon : 'text-slate-400'}`} />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">Drop it like it's hot</h3>
              <p className="text-slate-400 text-lg">Drag & drop your video or audio files here.</p>
            </div>
            <button onClick={() => fileInputRef.current.click()} className={`${styles.primaryBtn} px-8 py-4 text-lg transition-all`}>Select from Computer</button>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-black relative z-20">
             {mediaType === 'audio' ? (
               <div className="flex flex-col items-center gap-8">
                 <div className="w-48 h-48 rounded-full bg-slate-800 flex items-center justify-center shadow-2xl border-4 border-slate-700 relative overflow-hidden">
                    <div className={`absolute inset-0 rounded-full border-[20px] border-slate-900 opacity-30 ${isPlaying ? 'animate-spin-slow' : ''}`}></div>
                    <Music className={`w-16 h-16 ${styles.icon} relative z-10`} />
                 </div>
                 <div className="text-center"><h3 className="text-2xl font-bold text-white">{fileName}</h3><p className="text-slate-500 animate-pulse">Playing Audio...</p></div>
               </div>
             ) : (
               <video ref={videoRef} src={mediaSrc} className="w-full h-full object-contain focus:outline-none" controls autoPlay onError={handleMediaError} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
             )}
             {mediaType === 'audio' && <audio ref={videoRef} src={mediaSrc} controls className={`mt-8 w-full max-w-md z-10`} autoPlay onError={handleMediaError} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />}
          </div>
        )}
        {error && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900/95 text-red-100 px-8 py-8 rounded-2xl flex flex-col items-center gap-4 backdrop-blur-xl border border-red-500/30 shadow-2xl max-w-md text-center z-50">
            <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 mb-2"><AlertTriangle size={28} /></div>
            <div className="text-lg">{error}</div>
            <button onClick={() => { setError(null); setMediaSrc(null); }} className="mt-4 bg-white text-red-900 hover:bg-slate-200 px-6 py-2 rounded-lg transition-colors font-semibold">Close & Try Another</button>
          </div>
        )}
      </div>
      <div className={`${styles.nav} border-t p-3 flex items-center justify-between shrink-0 gap-4 relative z-20 transition-colors duration-500`}>
        <div className="flex items-center gap-4 overflow-hidden">
          <div className={`w-10 h-10 rounded flex items-center justify-center shrink-0 transition-colors ${mediaSrc ? styles.navBtnActive : 'bg-slate-800 text-slate-600'}`}>{mediaType === 'audio' ? <Music size={20} /> : <Video size={20} />}</div>
          <div className="min-w-0"><p className="font-medium text-sm text-white truncate">{fileName || "No media selected"}</p><p className="text-xs text-slate-500 truncate flex gap-2">{fileName ? "Local File" : "Waiting for input..."}{mediaSrc && <span className={`${styles.accentText} font-bold`}>• {isPlaying ? 'Playing' : 'Paused'}</span>}</p></div>
        </div>
        <div className="flex items-center gap-2">
           {mediaType === 'video' && mediaSrc && <button onClick={async () => document.pictureInPictureElement ? await document.exitPictureInPicture() : await videoRef.current.requestPictureInPicture()} className="p-2.5 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-all" title="Picture in Picture"><Monitor size={18} /></button>}
           <div className="h-8 w-px bg-slate-800 mx-2"></div>
           <button onClick={() => fileInputRef.current.click()} className="p-2.5 hover:bg-slate-800/50 rounded-lg text-slate-400 hover:text-white transition-all" title="Open File (Cmd/Ctrl+O)"><Upload size={18} /></button>
        </div>
      </div>
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="video/*,audio/*,.mkv,.avi,.mov,.flv,.wmv" />
    </div>
  );
}

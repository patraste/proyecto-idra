import { IBM_Plex_Mono, Inter } from 'next/font/google';

const plexMono = IBM_Plex_Mono({ weight: ['400', '600'], subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'] });

export default function Home() {
  // Estos son los datos que luego podrás cambiar desde tu panel de admin
  const target = 25110;
  const saved = 8450;
  const remaining = target - saved;
  const percentage = (saved / target) * 100;
  
  // Calculamos la versión de tu proyecto (ej. v0.33)
  const version = `v${(percentage / 100).toFixed(2)}`;

  return (
    <main className={`min-h-screen bg-[#090909] text-white flex flex-col items-center px-6 py-12 ${inter.className}`}>
      <div className="w-full max-w-md flex flex-col gap-16">

        {/* HEADER */}
        <header className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <h1 className={`text-xl font-semibold tracking-tight ${plexMono.className}`}>
              PA13.DEV
            </h1>
            <span className={`text-[#2DD4BF] text-sm ${plexMono.className}`}>
              PROJECT IDRA {version}
            </span>
          </div>
          <p className="text-[#9A9A9A] text-sm">
            Every ride starts somewhere.
          </p>
        </header>

        {/* PROJECT INFORMATION */}
        <section className="flex flex-col gap-4">
          <h2 className={`text-lg uppercase tracking-widest ${plexMono.className}`}>
            Java Idra Top
          </h2>
          <div className="flex flex-col gap-2 text-sm border-t border-b border-[#1a1a1a] py-4">
            <div className="flex justify-between">
              <span className="text-[#9A9A9A]">Target</span>
              <span className={plexMono.className}>${target.toLocaleString()} MXN</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9A9A9A]">Saved</span>
              <span className={`text-[#2DD4BF] ${plexMono.className}`}>${saved.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9A9A9A]">Remaining</span>
              <span className={plexMono.className}>${remaining.toLocaleString()}</span>
            </div>
          </div>
        </section>

        {/* PROGRESS BAR */}
        <section className="flex flex-col gap-4">
          <div className="h-8 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#2DD4BF] rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <div className={`text-center text-[#2DD4BF] text-2xl ${plexMono.className}`}>
            {percentage.toFixed(2)}%
          </div>
        </section>

        {/* RECENT HISTORY */}
        <section className="flex flex-col gap-4">
          <h3 className={`text-[#9A9A9A] text-xs uppercase tracking-widest ${plexMono.className}`}>
            Recent History
          </h3>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm pb-2">
              <span className="text-[#2DD4BF] font-medium">+1800</span>
              <span className="text-[#9A9A9A] flex-1 ml-4">Salary</span>
              <span className={`text-[#555555] text-xs ${plexMono.className}`}>2026.07.20</span>
            </div>
            <div className="flex justify-between items-center text-sm pb-2">
              <span className="text-[#EF4444] font-medium">-250</span>
              <span className="text-[#9A9A9A] flex-1 ml-4">Food</span>
              <span className={`text-[#555555] text-xs ${plexMono.className}`}>2026.07.19</span>
            </div>
          </div>
          <button className="text-left text-sm text-[#9A9A9A] mt-2">
            View all →
          </button>
        </section>

        {/* FOOTER */}
        <footer className="pt-12 flex flex-col gap-1 text-xs text-[#555555]">
          <span>Started July 2026</span>
          <span>Project IDRA © PA13</span>
        </footer>

      </div>
    </main>
  );
      }


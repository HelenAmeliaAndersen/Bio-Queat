import { useState } from 'react';
import { Language, VisualModelId } from '../types/bioquest';

interface InteractiveConceptVisualProps {
  visualId: VisualModelId;
  lang: Language;
}

export function InteractiveConceptVisual({ visualId, lang }: InteractiveConceptVisualProps) {
  const [mode, setMode] = useState<'a' | 'b'>('a');
  const [qFreq, setQFreq] = useState<number>(0.1);

  if (visualId === 'membrane-transport') {
    const isCold = mode === 'a';
    return (
      <div className="rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#4C6358]">
            {lang === 'fa' ? 'مدل تعاملی سیالیت غشا' : 'Interactive Membrane Fluidity Model'}
          </span>
          <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10">
            <button
              type="button"
              onClick={() => setMode('a')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                isCold ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'دمای پایین (۴°C)' : 'Low Temp (4 °C)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('b')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !isCold ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'دمای بالا (۴۰°C)' : 'High Temp (40 °C)'}
            </button>
          </div>
        </div>
        <svg viewBox="0 0 360 110" className="w-full h-28" aria-hidden="true">
          {[30, 75, 120, 165, 210, 255, 300].map((x, idx) => (
            <g key={x} transform={`translate(${x}, 0)`}>
              <circle cx="14" cy="24" r="9" fill="#176B4D" />
              <path
                d={isCold ? 'M11 33 L11 54 M17 33 L21 44 L17 54' : 'M11 33 L9 54 M17 33 L19 54'}
                stroke="#176B4D"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              {idx % 2 === 1 && (
                <rect
                  x="27"
                  y="30"
                  width="8"
                  height="20"
                  rx="3"
                  fill="#059669"
                  opacity={isCold ? 0.95 : 0.85}
                />
              )}
              <circle cx="14" cy="86" r="9" fill="#176B4D" opacity="0.85" />
              <path
                d="M11 77 L11 58 M17 77 L17 58"
                stroke="#176B4D"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                opacity="0.85"
              />
            </g>
          ))}
        </svg>
        <p className="text-xs text-[#4C6358] mt-1">
          {isCold
            ? lang === 'fa'
              ? 'کلسترول و اسیدهای چرب سیس مانع فشرده‌شدن کریستالی و سفت‌شدن غشا می‌شوند.'
              : 'Cholesterol and cis-kinks prevent tight packing, preserving fluidity in cold conditions.'
            : lang === 'fa'
              ? 'حلقه‌های استروئیدی کلسترول حرکت جانبی فسفولیپیدها را مهار کرده و پایداری غشا را حفظ می‌کنند.'
              : 'Cholesterol steroid rings restrain excessive lateral motion, stabilizing the bilayer.'}
        </p>
      </div>
    );
  }

  if (visualId === 'atp-synthase') {
    const normal = mode === 'a';
    return (
      <div className="rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#4C6358]">
            {lang === 'fa' ? 'شبیه‌ساز زنجیره تنفسی میتوکندری' : 'Mitochondrial Chemiosmosis Toggle'}
          </span>
          <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10">
            <button
              type="button"
              onClick={() => setMode('a')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                normal ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'حالت جفت‌شده (عادی)' : 'Coupled (Normal)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('b')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !normal ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'افزودن 2,4-DNP' : 'Add 2,4-DNP'}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center py-2">
          <div className="bg-white rounded-xl p-3 border border-[#176B4D]/10">
            <div className="text-[11px] text-[#4C6358]">{lang === 'fa' ? 'شیب +H' : 'H+ Gradient'}</div>
            <div className="text-sm font-semibold text-[#10241C] mt-1 font-mono-tabular">
              {normal ? (lang === 'fa' ? 'بالا' : 'High Δp') : (lang === 'fa' ? 'تخلیه‌شده' : 'Collapsed')}
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#176B4D]/10">
            <div className="text-[11px] text-[#4C6358]">{lang === 'fa' ? 'مصرف O2' : 'O2 Rate'}</div>
            <div className="text-sm font-semibold text-[#176B4D] mt-1 font-mono-tabular">
              {normal ? (lang === 'fa' ? 'متعادل' : 'Baseline') : (lang === 'fa' ? 'بسیار بالا ▲' : 'Elevated ▲')}
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#176B4D]/10">
            <div className="text-[11px] text-[#4C6358]">{lang === 'fa' ? 'سنتز ATP' : 'ATP Yield'}</div>
            <div className="text-sm font-semibold text-[#10241C] mt-1 font-mono-tabular">
              {normal ? (lang === 'fa' ? 'فعال' : 'Active') : (lang === 'fa' ? 'متوقف + گرما' : 'Halted + Heat')}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualId === 'hardy-weinberg') {
    const p = Number((1 - qFreq).toFixed(2));
    const p2 = (p * p * 100).toFixed(1);
    const twoPq = (2 * p * qFreq * 100).toFixed(1);
    const q2 = (qFreq * qFreq * 100).toFixed(2);
    return (
      <div className="rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <label htmlFor="hw-slider" className="text-xs font-medium text-[#10241C]">
            {lang === 'fa' ? `فراوانی آلل مغلوب (q): ${qFreq.toFixed(2)}` : `Recessive Allele Frequency (q): ${qFreq.toFixed(2)}`}
          </label>
          <span className="text-xs font-mono-tabular text-[#176B4D]">p = {p.toFixed(2)}</span>
        </div>
        <input
          id="hw-slider"
          type="range"
          min="0.02"
          max="0.5"
          step="0.02"
          value={qFreq}
          onChange={(e) => setQFreq(parseFloat(e.target.value))}
          className="w-full accent-[#176B4D] cursor-pointer"
        />
        <div className="grid grid-cols-3 gap-2 mt-3 text-center">
          <div className="bg-white rounded-xl p-2.5 border border-[#176B4D]/10">
            <div className="text-[11px] text-[#4C6358]">p² (AA)</div>
            <div className="text-sm font-semibold font-mono-tabular text-[#10241C]">{p2}%</div>
          </div>
          <div className="bg-[#DDF5E8] rounded-xl p-2.5 border border-[#176B4D]/20">
            <div className="text-[11px] text-[#176B4D] font-medium">2pq (Aa)</div>
            <div className="text-sm font-semibold font-mono-tabular text-[#176B4D]">{twoPq}%</div>
          </div>
          <div className="bg-white rounded-xl p-2.5 border border-[#176B4D]/10">
            <div className="text-[11px] text-[#4C6358]">q² (aa)</div>
            <div className="text-sm font-semibold font-mono-tabular text-[#10241C]">{q2}%</div>
          </div>
        </div>
      </div>
    );
  }

  if (visualId === 'bohr-effect') {
    const isSprint = mode === 'b';
    return (
      <div className="rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#4C6358]">
            {lang === 'fa' ? 'منحنی اشباع هموگلوبین' : 'O2 Dissociation Curve Shift'}
          </span>
          <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10">
            <button
              type="button"
              onClick={() => setMode('a')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !isSprint ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'استراحت (pH 7.4)' : 'Rest (pH 7.4)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('b')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                isSprint ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'ورزش شدید (pH 7.2)' : 'Sprint (pH 7.2)'}
            </button>
          </div>
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-28">
          <line x1="36" y1="100" x2="296" y2="100" stroke="#4C6358" strokeWidth="1.2" />
          <line x1="36" y1="12" x2="36" y2="100" stroke="#4C6358" strokeWidth="1.2" />
          {/* Resting Curve */}
          <path
            d="M36 100 C 65 95, 85 45, 130 25 C 185 16, 240 15, 290 14"
            fill="none"
            stroke="#176B4D"
            strokeWidth={isSprint ? '1.8' : '3'}
            strokeDasharray={isSprint ? '4 4' : undefined}
            opacity={isSprint ? 0.45 : 1}
          />
          {/* Rightward Shifted Bohr Curve */}
          <path
            d="M36 100 C 80 97, 115 62, 165 34 C 215 19, 255 16, 290 15"
            fill="none"
            stroke="#B45309"
            strokeWidth={isSprint ? '3' : '1.5'}
            opacity={isSprint ? 1 : 0.25}
          />
          <text x="160" y="114" textAnchor="middle" fontSize="9" fill="#4C6358">
            pO2 (mmHg)
          </text>
          <text x="16" y="58" textAnchor="middle" fontSize="9" fill="#4C6358" transform="rotate(-90 16 58)">
            % HbO2
          </text>
        </svg>
        <p className="text-xs text-[#4C6358]">
          {isSprint
            ? lang === 'fa'
              ? 'کاهش pH و افزایش CO2 منحنی را به راست منتقل کرده و P50 را بالا می‌برد تا اکسیژن بیشتری در ماهیچه آزاد شود.'
              : 'Rightward Bohr shift raises P50, unloading extra oxygen directly to metabolically active tissue.'
            : lang === 'fa'
              ? 'در pH طبیعی ۷٫۴، هموگلوبین در شش‌ها به سرعت اشباع می‌شود (منحنی پیوسته سبز).'
              : 'At resting pH 7.4, hemoglobin loads oxygen efficiently in alveolar capillaries.'}
        </p>
      </div>
    );
  }

  if (visualId === 'xylem-phloem') {
    const isOpen = mode === 'a';
    return (
      <div className="rounded-2xl border border-[#176B4D]/15 bg-[#F7F8F3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[#4C6358]">
            {lang === 'fa' ? 'تنظیم روزنه و تورژسانس' : 'Guard Cell Turgor State'}
          </span>
          <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#176B4D]/10">
            <button
              type="button"
              onClick={() => setMode('a')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                isOpen ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'نور آبی (روزنه باز)' : 'Blue Light (Open)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('b')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !isOpen ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {lang === 'fa' ? 'خشکی / ABA (بسته)' : 'Drought / ABA (Closed)'}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white rounded-xl p-3 border border-[#176B4D]/10">
            <div className="text-[#4C6358]">{lang === 'fa' ? 'غشای یاخته نگهبان' : 'Ion Flux'}</div>
            <div className="font-semibold text-[#176B4D] mt-1">
              {isOpen
                ? lang === 'fa' ? 'ورود +K و -Cl و آب' : 'K+, Cl-, H2O Influx'
                : lang === 'fa' ? 'خروج +K و آب' : 'K+, Cl-, H2O Efflux'}
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#176B4D]/10">
            <div className="text-[#4C6358]">{lang === 'fa' ? 'فشار آوند چوبی' : 'Transpiration Pull'}</div>
            <div className="font-semibold text-[#10241C] mt-1">
              {isOpen
                ? lang === 'fa' ? 'تعرق فعال (Ψp منفی)' : 'Active Negative Tension'
                : lang === 'fa' ? 'حفظ آب برگ' : 'Water Conserved'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback compact formula visual for dna-transcription & trophic-pyramid
  return (
    <div className="rounded-2xl border border-[#176B4D]/15 bg-[#DDF5E8]/45 p-4 text-xs text-[#10241C]">
      {visualId === 'dna-transcription' ? (
        <div className="space-y-1.5 font-mono-tabular">
          <div className="text-[#4C6358]">
            {lang === 'fa' ? 'رشته رمزگذار (غیرالگو):' : 'Coding Strand (Non-template):'}
          </div>
          <div className="text-[#10241C] font-medium">5′ — A T G  C A T  G G C — 3′</div>
          <div className="text-[#176B4D] font-semibold">5′ — A U G  C A U  G G C — 3′  (mRNA)</div>
          <div className="text-[#4C6358]">3′ — T A C  G T A  C C G — 5′  ({lang === 'fa' ? 'الگو' : 'Template'})</div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between bg-white/80 rounded-lg px-3 py-2">
            <span>{lang === 'fa' ? 'شکارچیان عالی (سطح ۴)' : 'Tertiary Consumers'}</span>
            <span className="font-mono-tabular font-semibold text-[#176B4D]">10 kcal</span>
          </div>
          <div className="flex items-center justify-between bg-white/80 rounded-lg px-3 py-2">
            <span>{lang === 'fa' ? 'گیاه‌خواران (سطح ۲)' : 'Primary Consumers'}</span>
            <span className="font-mono-tabular font-semibold text-[#176B4D]">1,000 kcal</span>
          </div>
          <div className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-[#176B4D]/15">
            <span>{lang === 'fa' ? 'تولیدکنندگان اولیه (NPP)' : 'Primary Producers (NPP)'}</span>
            <span className="font-mono-tabular font-semibold text-[#176B4D]">10,000 kcal</span>
          </div>
        </div>
      )}
    </div>
  );
}

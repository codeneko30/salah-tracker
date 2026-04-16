


import { useState } from 'react';
import { ArrowLeft, ArrowRight, HelpCircle, CheckCircle2 } from 'lucide-react';

export default function CalculationMethodScreen() {
  const [selectedMethod, setSelectedMethod] = useState('bangladesh');

  const methods = [
    { id: 'bangladesh', name: 'Bangladesh Islamic Foundation', recommended: true },
    { id: 'karachi', name: 'Karachi / Hanafi', recommended: false },
    { id: 'mwl', name: 'Muslim World League (MWL)', recommended: false },
    { id: 'isna', name: 'ISNA', recommended: false },
    { id: 'egyptian', name: 'Egyptian', recommended: false },
    { id: 'diyanet', name: 'Diyanet (Turkey)', recommended: false },
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2B3630] font-sans flex flex-col">

      {/* ===== MAIN WRAPPER (CENTERED) ===== */}
      <div className="w-full max-w-3xl mx-auto flex flex-col flex-1">

        {/* ===== HEADER ===== */}
        <header className="w-full ">

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

        {/* Left Side */}
        <div className="flex items-center gap-3">

          <button
            
            className="p-2 -ml-2 rounded-full hover:bg-black/5 transition"
          >
            <ArrowLeft size={20} className="text-[#4A6B56]" />
          </button>

          <span className="font-serif text-lg font-semibold text-[#4A6B56]">
            Terra Prayer
          </span>

        </div>

        {/* Right Side */}
        <div className="inline-flex items-center gap-1 bg-[#E5E7EB] rounded-full px-3 py-1.5 text-sm">
            <span className="text-[#4A6B56] font-semibold">Step 1</span>
            <span className="text-gray-400">of 2</span>
          </div>

      </div>

    </header>

        {/* ===== MAIN CONTENT ===== */}
        <main className="flex-1 px-4 sm:px-6 md:px-8 pb-32 overflow-y-auto">

          {/* Title Section */}
          <div className="mb-6 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold leading-tight mb-2">
              Choose your calculation method
            </h1>

            <p className="text-gray-500 text-sm sm:text-base">
              You can change this anytime in Settings
            </p>

            {/* Progress */}
            <div className="mt-6 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-[#4A6B56] rounded-full"></div>
            </div>
          </div>

          {/* ===== OPTIONS ===== */}
          <div className="space-y-3">
            {methods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all text-left group
                ${selectedMethod === method.id
                    ? 'bg-[#EBE9E4] border-2 border-[#4A6B56] shadow-sm'
                    : 'bg-[#EBE9E4] border-2 border-transparent hover:bg-gray-200'
                  }`}
              >
                <div className="flex items-center gap-4">

                  {/* Radio */}
                  <div
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center
                    ${selectedMethod === method.id
                        ? 'border-[#4A6B56] bg-[#4A6B56]'
                        : 'border-gray-400 bg-white'
                      }`}
                  >
                    {selectedMethod === method.id && (
                      <CheckCircle2 size={14} className="text-white" />
                    )}
                  </div>

                  {/* Text */}
                  <div>
                    <span className="font-medium block">
                      {method.name}
                    </span>

                    {method.recommended && (
                      <span className="text-[10px] sm:text-xs font-bold text-[#4A6B56] bg-[#D8E6D6] px-2 py-0.5 rounded-full mt-1 inline-block">
                        RECOMMENDED
                      </span>
                    )}
                  </div>
                </div>

                {/* Info Icon */}
                <HelpCircle
                  size={18}
                  className="text-gray-400 group-hover:text-gray-600 transition"
                />
              </button>
            ))}
          </div>

        </main>
      </div>

      {/* ===== FOOTER (FIXED + SAFE WIDTH) ===== */}
      <div className="fixed bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-[#F9F7F2] via-[#F9F7F2] to-transparent">

        <div className="w-full max-w-3xl mx-auto">
          <button className="w-full bg-[#4A6B56] hover:bg-[#3d5a48] text-white font-bold py-3 sm:py-4 rounded-full flex items-center justify-center gap-2 shadow-lg active:scale-95 transition">
            Next
            <ArrowRight size={20} />
          </button>
        </div>

      </div>

    </div>
  );
}
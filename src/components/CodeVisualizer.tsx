import React, { useState } from 'react';
import { Code2, Database, ShieldCheck, Terminal, Play, CheckCircle2, ArrowRight, Layers, Webhook } from 'lucide-react';

export const CodeVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'php' | 'api' | 'architecture'>('php');
  const [isRunningSim, setIsRunningSim] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const runSimulation = () => {
    if (isRunningSim) return;
    setIsRunningSim(true);
    setSimStep(1);

    const timer1 = setTimeout(() => setSimStep(2), 700);
    const timer2 = setTimeout(() => setSimStep(3), 1400);
    const timer3 = setTimeout(() => setSimStep(4), 2100);
    const timer4 = setTimeout(() => setSimStep(5), 2800);
    const timer5 = setTimeout(() => {
      setIsRunningSim(false);
      setSimStep(0);
    }, 3600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  };

  const phpSnippet = `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Services\\VerificationService;
use App\\Models\\UserContractor;
use Illuminate\\Http\\Request;

class BusinessWorkflowController extends Controller
{
    public function __construct(
        protected VerificationService $service
    ) {}

    public function processRequest(Request $request)
    {
        // 1. Authenticate & Validate Request
        $validated = $request->validate([
            'contractor_id' => 'required|exists:contractors,id',
            'doc_type'      => 'required|string',
            'otp_token'     => 'required|numeric'
        ]);

        // 2. Execute Business Logic & Permission Check
        $status = $this->service->verifyAndProcess($validated);

        // 3. MySQL Database Transaction & API Dispatch
        return response()->json([
            'success' => true,
            'message' => 'Workflow executed cleanly',
            'data'    => $status
        ], 200);
    }
}`;

  const apiSnippet = `// REST API Endpoint & Authentication Middleware
Route::middleware(['auth:sanctum', 'permission:manage-contractors'])
     ->prefix('v1/business')
     ->group(function () {
         Route::post('/verify-contractor', [BusinessWorkflowController::class, 'processRequest']);
         Route::get('/patient-documents/{id}', [ClinicController::class, 'getPatientDocs']);
         Route::post('/otp/generate', [VerificationController::class, 'sendOtp']);
     });`;

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl bg-[#0F1115] border border-white/10 overflow-hidden code-window">
      {/* Window Header */}
      <div className="bg-[#12151A] px-4 py-3 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 max-w-full overflow-hidden">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] flex-shrink-0"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] flex-shrink-0"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F] flex-shrink-0"></div>
          <span className="ml-1 font-mono text-xs text-gray-400 font-semibold flex items-center gap-1.5 truncate">
            <Code2 className="w-3.5 h-3.5 text-[#FF2D20] flex-shrink-0" />
            <span>Laravel / PHP Backend Core</span>
          </span>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center bg-[#08090B] p-1 rounded-lg border border-white/10 text-xs font-mono w-full sm:w-auto overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('php')}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer flex-shrink-0 ${
              activeTab === 'php' ? 'bg-[#FF2D20]/20 text-[#FF2D20] font-semibold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Controller.php
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer flex-shrink-0 ${
              activeTab === 'api' ? 'bg-[#FF2D20]/20 text-[#FF2D20] font-semibold' : 'text-gray-400 hover:text-white'
            }`}
          >
            api.php
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer flex-shrink-0 ${
              activeTab === 'architecture' ? 'bg-[#FF2D20]/20 text-[#FF2D20] font-semibold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Workflow
          </button>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm bg-[#08090B] min-h-[320px] flex flex-col justify-between">
        {activeTab === 'php' && (
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2 pb-2 border-b border-white/5 text-gray-500 text-[11px]">
              <span className="truncate">App/Http/Controllers/Api/BusinessWorkflowController.php</span>
              <span className="text-[#FF2D20] font-semibold flex-shrink-0">PHP 8.2 • Laravel 10.x</span>
            </div>
            <pre className="text-gray-300 overflow-x-auto leading-relaxed max-h-[260px] scrollbar-thin">
              <code>
                {phpSnippet.split('\n').map((line, idx) => (
                  <div key={idx} className="flex">
                    <span className="w-8 text-gray-600 select-none text-right pr-3">{idx + 1}</span>
                    <span className="flex-1">
                      {line.includes('class') || line.includes('function') || line.includes('namespace') || line.includes('return') ? (
                        <span className="text-[#FF2D20] font-semibold">{line}</span>
                      ) : line.includes('//') ? (
                        <span className="text-gray-500 italic">{line}</span>
                      ) : line.includes('$validated') || line.includes('$status') ? (
                        <span className="text-amber-300">{line}</span>
                      ) : (
                        <span>{line}</span>
                      )}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2 pb-2 border-b border-white/5 text-gray-500 text-[11px]">
              <span>routes/api.php</span>
              <span className="text-emerald-400 font-semibold">Sanctum Auth & RBAC Permissions</span>
            </div>
            <pre className="text-gray-300 overflow-x-auto leading-relaxed">
              <code>{apiSnippet}</code>
            </pre>
            <div className="mt-4 p-3 rounded-xl bg-[#12151A] border border-white/10 space-y-2">
              <div className="text-xs text-gray-400 font-sans font-medium flex items-center justify-between">
                <span>API Endpoint Health</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Active / Ready
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded bg-[#08090B] border border-white/5 text-gray-300 flex items-center justify-between gap-2">
                  <span className="truncate">POST /api/v1/verify</span>
                  <span className="text-emerald-400 font-semibold flex-shrink-0">200 OK</span>
                </div>
                <div className="p-2 rounded bg-[#08090B] border border-white/5 text-gray-300 flex items-center justify-between gap-2">
                  <span className="truncate">POST /api/v1/otp</span>
                  <span className="text-emerald-400 font-semibold flex-shrink-0">201 Sent</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Real-World Business Architecture Visual</span>
              <button
                onClick={runSimulation}
                disabled={isRunningSim}
                className="px-3 py-1 rounded bg-[#FF2D20] text-white text-xs font-sans font-medium flex items-center gap-1.5 hover:bg-[#E02619] transition-all cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3 h-3 fill-current" />
                {isRunningSim ? 'Simulating Workflow...' : 'Simulate Request'}
              </button>
            </div>

            {/* Architecture Flow Visual */}
            <div className="p-4 rounded-xl bg-[#12151A] border border-white/10 space-y-3 overflow-x-auto scrollbar-thin">
              <div className="flex items-center justify-between gap-1 text-[11px] min-w-[460px]">
                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 1 ? 'border-[#FF2D20] bg-[#FF2D20]/20 text-white shadow-[0_0_15px_rgba(255,45,32,0.5)]' : 'border-white/10 bg-[#08090B] text-gray-400'
                }`}>
                  <Code2 className="w-4 h-4 mx-auto mb-1 text-[#FF2D20]" />
                  Laravel Core
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 1 ? 'text-[#FF2D20]' : 'text-gray-600'}`} />
                
                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 2 ? 'border-[#FF2D20] bg-[#FF2D20]/20 text-white shadow-[0_0_15px_rgba(255,45,32,0.5)]' : 'border-white/10 bg-[#08090B] text-gray-400'
                }`}>
                  <Layers className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                  Business Logic
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 2 ? 'text-[#FF2D20]' : 'text-gray-600'}`} />

                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 3 ? 'border-[#FF2D20] bg-[#FF2D20]/20 text-white shadow-[0_0_15px_rgba(255,45,32,0.5)]' : 'border-white/10 bg-[#08090B] text-gray-400'
                }`}>
                  <Webhook className="w-4 h-4 mx-auto mb-1 text-sky-400" />
                  REST API
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 3 ? 'text-[#FF2D20]' : 'text-gray-600'}`} />

                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 4 ? 'border-[#FF2D20] bg-[#FF2D20]/20 text-white shadow-[0_0_15px_rgba(255,45,32,0.5)]' : 'border-white/10 bg-[#08090B] text-gray-400'
                }`}>
                  <Database className="w-4 h-4 mx-auto mb-1 text-indigo-400" />
                  MySQL DB
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 4 ? 'text-[#FF2D20]' : 'text-gray-600'}`} />

                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 5 ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'border-white/10 bg-[#08090B] text-gray-400'
                }`}>
                  <CheckCircle2 className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                  Web App
                </div>
              </div>

              {/* Status Simulation Output */}
              <div className="p-2.5 rounded bg-[#08090B] border border-white/5 font-mono text-[11px] text-gray-400 flex items-center justify-between">
                <span>Execution Status:</span>
                <span className="text-white font-semibold">
                  {simStep === 0 && 'Ready for request payload'}
                  {simStep === 1 && '▶ Validating Laravel Sanctum Request...'}
                  {simStep === 2 && '▶ Processing Business Logic Rules & Permissions...'}
                  {simStep === 3 && '▶ Dispatching REST API Integration Payload...'}
                  {simStep === 4 && '▶ Committing MySQL Transaction...'}
                  {simStep === 5 && '✔ 200 OK — Web Application Updated Cleanly!'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Floating Technical Indicators Bar */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400 flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> RBAC Auth Active
            </span>
            <span className="flex items-center gap-1.5 text-sky-400 font-semibold">
              <Database className="w-3.5 h-3.5" /> MySQL Connected
            </span>
          </div>

          {/* Blinking Cursor Terminal Line */}
          <div className="flex items-center gap-1 font-mono text-gray-400">
            <Terminal className="w-3.5 h-3.5 text-[#FF2D20]" />
            <span>php artisan test --parallel</span>
            <span className="w-2 h-4 bg-[#FF2D20] animate-cursor"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

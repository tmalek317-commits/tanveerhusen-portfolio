import React, { useState } from 'react';
import { Code2, Database, Play, CheckCircle2, ArrowRight, Layers, Webhook } from 'lucide-react';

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
    <div className="w-full max-w-2xl mx-auto rounded-2xl bg-surface border border-line overflow-hidden code-window">
      {/* Window Header */}
      <div className="bg-card px-4 py-3 border-b border-line flex flex-col items-start gap-2.5">
        <div className="flex items-center gap-2 max-w-full overflow-hidden">
          <span className="ml-1 text-xs text-muted font-semibold flex items-center gap-1.5 truncate">
            <Code2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
            <span>Sample Laravel code</span>
          </span>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center bg-page p-1 rounded-lg border border-line text-xs w-full sm:w-auto overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('php')}
            className={`px-3 py-2 rounded transition-colors cursor-pointer flex-shrink-0 ${
              activeTab === 'php' ? 'bg-accent/20 text-accent font-semibold' : 'text-muted hover:text-ink'
            }`}
          >
            Controller.php
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`px-3 py-2 rounded transition-colors cursor-pointer flex-shrink-0 ${
              activeTab === 'api' ? 'bg-accent/20 text-accent font-semibold' : 'text-muted hover:text-ink'
            }`}
          >
            api.php
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-2 rounded transition-colors cursor-pointer flex-shrink-0 ${
              activeTab === 'architecture' ? 'bg-accent/20 text-accent font-semibold' : 'text-muted hover:text-ink'
            }`}
          >
            Workflow
          </button>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="p-4 sm:p-5 text-xs sm:text-sm bg-page min-h-[320px] flex flex-col justify-between">
        {activeTab === 'php' && (
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2 pb-2 border-b border-line/60 text-muted text-xs">
              <span className="truncate">App/Http/Controllers/Api/BusinessWorkflowController.php</span>
              <span className="text-accent font-semibold flex-shrink-0">PHP 8.2 • Laravel 10.x</span>
            </div>
            <pre className="text-body overflow-x-auto leading-relaxed max-h-[260px] scrollbar-thin">
              <code>
                {phpSnippet.split('\n').map((line, idx) => (
                  <div key={idx} className="flex">
                    <span className="w-8 text-muted select-none text-right pr-3">{idx + 1}</span>
                    <span className="flex-1">
                      {line.includes('class') || line.includes('function') || line.includes('namespace') || line.includes('return') ? (
                        <span className="text-accent font-semibold">{line}</span>
                      ) : line.includes('//') ? (
                        <span className="text-muted italic">{line}</span>
                      ) : line.includes('$validated') || line.includes('$status') ? (
                        <span className="text-code">{line}</span>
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2 pb-2 border-b border-line/60 text-muted text-xs">
              <span>routes/api.php</span>
              <span className="text-ok font-semibold">Sanctum Auth & RBAC Permissions</span>
            </div>
            <pre className="text-body overflow-x-auto leading-relaxed">
              <code>{apiSnippet}</code>
            </pre>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Real-World Business Architecture Visual</span>
              <button
                onClick={runSimulation}
                disabled={isRunningSim}
                className="px-3 py-1 rounded bg-btn text-on-btn text-xs font-sans font-medium flex items-center gap-1.5 hover:bg-btn-hover transition-all cursor-pointer disabled:opacity-50"
              >
                <Play className="w-3 h-3 fill-current" />
                {isRunningSim ? 'Simulating Workflow...' : 'Simulate Request'}
              </button>
            </div>

            {/* Architecture Flow Visual */}
            <div className="p-4 rounded-xl bg-card border border-line space-y-3 overflow-x-auto scrollbar-thin">
              <div className="flex items-center justify-between gap-1 text-xs min-w-[460px]">
                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 1 ? 'border-accent bg-accent/20 text-ink' : 'border-line bg-page text-muted'
                }`}>
                  <Code2 className="w-4 h-4 mx-auto mb-1 text-accent" />
                  Laravel Core
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 1 ? 'text-accent' : 'text-muted'}`} />
                
                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 2 ? 'border-accent bg-accent/20 text-ink' : 'border-line bg-page text-muted'
                }`}>
                  <Layers className="w-4 h-4 mx-auto mb-1 text-accent" />
                  Business Logic
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 2 ? 'text-accent' : 'text-muted'}`} />

                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 3 ? 'border-accent bg-accent/20 text-ink' : 'border-line bg-page text-muted'
                }`}>
                  <Webhook className="w-4 h-4 mx-auto mb-1 text-accent" />
                  REST API
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 3 ? 'text-accent' : 'text-muted'}`} />

                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 4 ? 'border-accent bg-accent/20 text-ink' : 'border-line bg-page text-muted'
                }`}>
                  <Database className="w-4 h-4 mx-auto mb-1 text-accent" />
                  MySQL DB
                </div>
                <ArrowRight className={`w-3.5 h-3.5 ${simStep >= 4 ? 'text-accent' : 'text-muted'}`} />

                <div className={`p-2.5 rounded-lg border text-center transition-all ${
                  simStep === 5 ? 'border-ok bg-ok/20 text-ok' : 'border-line bg-page text-muted'
                }`}>
                  <CheckCircle2 className="w-4 h-4 mx-auto mb-1 text-ok" />
                  Web App
                </div>
              </div>

              {/* Status Simulation Output */}
              <div className="p-2.5 rounded bg-page border border-line/60 text-xs text-muted flex items-center justify-between">
                <span>Execution Status:</span>
                <span className="text-ink font-semibold">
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

      </div>
    </div>
  );
};

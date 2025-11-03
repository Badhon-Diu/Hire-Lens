import { motion } from "motion/react";

const BentoGrid = () => {
  return (
    <div className="relative">
      <motion.div
        animate={{ scale: [1, 0.4, 1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden sm:block absolute top-12 left-1/2 -translate-x-1/2
           w-[70vw] sm:w-[60vw] md:w-[50vw] max-w-[800px]
           h-[30vh] sm:h-[35vh] md:h-[40vh] max-h-[500px]
           bg-purple-200/60 rounded-full blur-2xl"
      />

      <div className="backdrop-blur-xl bg-gray-100/50 border border-gray-200/30 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
          <h2 className="text-center text-base/7 font-semibold text-indigo-600">
            HIRELENS CORE INTELLIGENCE
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
            Stop Guessing. Start Verifying. Hire Smarter.
          </p>
          <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">
            {/* Multi-Source Profile Analysis - Left tall column */}
            <div className="relative lg:row-span-2">
              <div className="absolute inset-px rounded-lg bg-gradient-to-b from-indigo-50 to-white lg:rounded-l-4xl" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
                <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                  <p className="mt-2 text-lg font-medium tracking-tight text-gray-900 max-lg:text-center">
                    Multi-Source Profile Analysis
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                    Cross-reference CVs, LinkedIn profiles, and GitHub accounts for comprehensive verification with AI-powered credibility scoring.
                  </p>
                </div>
                <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-sm">
                  <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-[12cqw] border-x-[3cqw] border-t-[3cqw] border-gray-300 bg-white shadow-xl">
                    {/* New Multi-Source Verification Dashboard */}
                    <div className="p-4 space-y-4">
                      {/* Platform Sources */}
                      <div className="grid grid-cols-3 mt-6 gap-2">
                        <div className="text-center">
                          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center mb-1">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div className="text-xs font-medium text-gray-600">CV</div>
                          <div className="w-2 h-2 bg-green-400 rounded-full mx-auto mt-1 animate-pulse"></div>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-blue-100 to-indigo-50 rounded-lg flex items-center justify-center mb-1">
                            <svg className="w-6 h-6 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                          </div>
                          <div className="text-xs font-medium text-gray-600">LinkedIn</div>
                          <div className="w-2 h-2 bg-green-400 rounded-full mx-auto mt-1 animate-pulse"></div>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 mx-auto bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center mb-1">
                            <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                          </div>
                          <div className="text-xs font-medium text-gray-600">GitHub</div>
                          <div className="w-2 h-2 bg-green-400 rounded-full mx-auto mt-1 animate-pulse"></div>
                        </div>
                      </div>

                      {/* Verification Flow Animation */}
                      <div className="relative my-16 h-24 flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 border-4 border-indigo-200 rounded-full"></div>
                          <div className="absolute w-24 h-24 border-4 border-purple-300 rounded-full animate-ping"></div>
                          <div className="absolute w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Verification Results */}
                      <div className="space-y-2 mt-4">
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-xs font-medium text-green-700">Experience Match</span>
                            </div>
                            <span className="text-xs font-bold text-green-600">95%</span>
                          </div>
                        </div>
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-xs font-medium text-blue-700">Skills Verification</span>
                            </div>
                            <span className="text-xs font-bold text-blue-600">88%</span>
                          </div>
                        </div>
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span className="text-xs font-medium text-purple-700">Education Check</span>
                            </div>
                            <span className="text-xs font-bold text-purple-600">100%</span>
                          </div>
                        </div>
                      </div>

                      {/* AI Analysis Badge */}
                      <div className="mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-2 text-center">
                        <div className="text-xs font-bold text-white">AI Confidence Score: 94%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-gray-900/10 lg:rounded-l-4xl" />
            </div>

            {/* Automated Reference Calling - Top middle */}
            <div className="relative  max-lg:row-start-1">
              <div className="absolute inset-px rounded-lg   bg-gradient-to-br from-purple-50 to-white max-lg:rounded-t-4xl" />
              <div className="relative flex h-full flex-col  mt-6 mb-9 overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
                <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                  <p className="mt-2 text-lg font-medium tracking-tight text-gray-900 max-lg:text-center">
                    AI-Powered Reference Calls
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                    Automated calls with natural conversations, real-time transcription, and AI-powered analysis using ElevenLabs technology.
                  </p>
                </div>
                <div className="flex flex-1 items-center justify-center px-8 max-lg:pt-10 max-lg:pb-12 sm:px-10 lg:pb-2">
                  {/* Phone call interface mockup */}
                  <div className="relative w-full max-w-xs">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 shadow-xl">
                      <div className="bg-white/10 backdrop-blur rounded-lg p-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
                          <div className="flex-1 space-y-1">
                            <div className="h-2 bg-white/30 rounded w-3/4"></div>
                            <div className="h-2 bg-white/20 rounded w-1/2"></div>
                          </div>
                        </div>
                        <div className="space-y-1 mt-3">
                          <div className="h-2 bg-white/20 rounded"></div>
                          <div className="h-2 bg-white/20 rounded w-5/6"></div>
                          <div className="h-2 bg-white/20 rounded w-4/6"></div>
                        </div>
                      </div>
                      <div className="mt-3 flex justify-center gap-3">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-gray-900/10 max-lg:rounded-t-4xl" />
            </div>

            {/* Real-Time Interview Support - Bottom middle */}
            <div className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2">
              <div className="absolute inset-px rounded-lg bg-gradient-to-tr from-green-50 to-white" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
                <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                  <p className="mt-2 text-lg font-medium tracking-tight text-gray-900 max-lg:text-center">
                    Live Interview Support
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                    Real-time prompts, inconsistency detection, and AI-generated follow-up questions during interviews.
                  </p>
                </div>
                <div className="@container flex flex-1 items-center justify-center max-lg:py-6 lg:pb-2">
                  {/* Interview interface mockup */}
                  <div className="w-full px-8">
                    <div className="bg-gray-900 rounded-lg p-3 shadow-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <div className="h-2 bg-green-400/30 rounded w-3/4"></div>
                        </div>
                        <div className="flex items-center gap-2 pl-4">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                          <div className="h-2 bg-yellow-400/30 rounded w-2/3"></div>
                        </div>
                        <div className="flex items-center gap-2 pl-4">
                          <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                          <div className="h-2 bg-red-400/30 rounded w-1/2"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-gray-900/10" />
            </div>

            {/* Comprehensive Dashboard - Right tall column */}
            <div className="relative lg:row-span-2">
              <div className="absolute inset-px rounded-lg bg-gradient-to-b from-blue-50 to-white max-lg:rounded-b-4xl lg:rounded-r-4xl" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
                <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                  <p className="mt-2 text-lg font-medium tracking-tight text-gray-900 max-lg:text-center">
                    Comprehensive Dashboard
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-gray-600 max-lg:text-center">
                    Unified candidate profiles, processing pipeline tracking, flag management, and detailed export reports.
                  </p>
                </div>
                <div className="relative min-h-120 w-full grow">
                  <div className="absolute top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-white shadow-xl border border-gray-200">
                    <div className="flex bg-gray-50 border-b border-gray-200">
                      <div className="-mb-px flex text-sm/6 font-medium text-gray-600">
                        <div className="border-r border-b border-r-gray-200 border-b-gray-300 bg-white px-4 py-2 text-gray-900">
                          User's Data
                        </div>
                        <div className="border-r border-gray-200 px-4 py-2">
                          Analytics
                        </div>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      {/* Pipeline visualization */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                            <span className="text-xs font-bold text-green-600">5</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-semibold">Verified</div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-green-500 h-2 rounded-full" style={{width: '75%'}}></div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center">
                            <span className="text-xs font-bold text-yellow-600">3</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-semibold">In Review</div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-yellow-500 h-2 rounded-full" style={{width: '45%'}}></div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                            <span className="text-xs font-bold text-red-600">2</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-semibold">Flagged</div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-red-500 h-2 rounded-full" style={{width: '20%'}}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 p-2 bg-blue-50 rounded flex items-center gap-2">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="text-xs text-blue-600 font-medium">Export Report</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-gray-900/10 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BentoGrid;
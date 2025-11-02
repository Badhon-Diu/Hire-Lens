import first from "../assets/first.png";
import second from "../assets/second.png";
const FeaturesSection = () => {
  return (
    <div
      id="how"
      className="mx-auto max-w-7xl   mt-5 pt-5 lg:pt-20 pb-8 lg:pb-0 select-none lg:border-x border-zinc-200 overflow-hidden border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors"
    >
      {/* Header */}
      <div className="mx-auto max-w-2xl sm:text-center px-5 lg:px-0">
        <h2 className="text-lg/10 font-base text-zinc-500 uppercase">
          How it works
        </h2>
        <p className="mt-2 text-4xl font-medium tracking-tight text-pretty text-black sm:text-5xl sm:text-balance">
          Unmask helps with everything it checks and hears.
        </p>
      </div>

      {/* Top grid (two feature cards) */}
      <div className="grid lg:grid-cols-2 mt-12 mb-16 lg:mb-0 pointer-events-none lg:border-y  border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 transition-colors lg:divide-x divide-zinc-200">
        {/* Left: User Info Check */}
        <div className="relative">
          <img
            alt="Screen monitoring feature"
            loading="lazy"
            width="600"
            height="400"
            className="w-full border-none  h-auto p-4"
            src={first}
          />
          <div className="px-8 py-6">
            <h2 className="text-2xl font-medium break-words">
              User Info Check
            </h2>
            <p className="mt-3 text-base leading-5 text-zinc-600 break-words">
              Upload a CV, LinkedIn, and GitHub. Unmask flags timeline gaps,
              fake profiles, and missing signals.
            </p>
          </div>
          <div className="hidden lg:block absolute bg-[#0055FE] w-1 h-[2.125rem] bottom-[4.5rem] -left-[1px]"></div>
        </div>

        {/* Right: Reference Call Automation */}
        <div className="relative">
          <img
            alt="Reference Call Automation"
            loading="lazy"
            width="600"
            height="400"
            className="w-full h-auto p-4 rounded-4xl"
            src={second}
          />
          <div className="px-8 py-6">
            <h2 className="text-2xl font-medium break-words">
              Reference Call Automation
            </h2>
            <p className="mt-3 text-base leading-5 text-zinc-600 break-words">
              Add past references — Unmask automates the call, transcribes
              responses, and checks them against the candidate's story.
            </p>
          </div>
          <div className="hidden lg:block absolute bg-[#0055FE] w-1 h-[2.125rem] bottom-[4.5rem] -left-[1px]"></div>
        </div>
      </div>

      {/* Bottom split row */}
      <div className="relative pointer-events-none lg:border-b border-zinc-200">
        <div className="grid lg:grid-cols-2">
          {/* Left: text block + small image */}
          <div className="px-8 py-12 lg:py-16 flex flex-col justify-start">
            <div>
              <h2 className="text-2xl font-medium break-words">
                Live Interview Feedback
              </h2>
              <p className="mt-3 text-base leading-5 text-zinc-600 break-words">
                Get real-time prompts and live transcripts during calls. Unmask
                highlights inconsistencies and suggests questions on the spot.
              </p>
            </div>
            <div className="mt-6 mb-4 lg:mb-0">
              <img
                alt="Additional feedback component"
                loading="lazy"
                width="400"
                height="300"
                className="w-full max-w-md h-auto "
                src="https://camo.githubusercontent.com/3cae61090608b8cbd681f5825ca5ac76af8d8d3ee12024926d51c5480aef5d6c/68747470733a2f2f796176757a63656c696b65722e6769746875622e696f2f73616d706c652d696d616765732f696d6167652d313032312e6a7067"
              />
            </div>
            <div className="hidden lg:block absolute bg-[#0055FE] w-1 h-[2.125rem] top-[4rem] -left-[1px]"></div>
          </div>

          {/* Right: big image */}
          <div className="relative overflow-hidden">
            <img
              alt="Live Interview Feedback"
              loading="lazy"
              width="600"
              height="400"
              className="w-full p-4 rounded-4xl h-auto object-cover object-top"
              src="https://camo.githubusercontent.com/3cae61090608b8cbd681f5825ca5ac76af8d8d3ee12024926d51c5480aef5d6c/68747470733a2f2f796176757a63656c696b65722e6769746875622e696f2f73616d706c652d696d616765732f696d6167652d313032312e6a7067"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;

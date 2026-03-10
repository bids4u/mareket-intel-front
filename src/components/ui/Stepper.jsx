export default function Stepper({ steps, currentStep }) {
  return (
    <div className="sticky top-0 bg-gray-100 pb-6 z-10">
      <div className="flex items-center justify-between max-w-4xl mx-auto">

        {steps.map((step, index) => {

          const stepNumber = index + 1;
          const active = stepNumber === currentStep;
          const complete = stepNumber < currentStep;

          return (
            <div key={step} className="flex items-center flex-1">

              <div className="flex flex-col items-center">

                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition
                  ${
                    complete
                      ? "bg-green-500 text-white"
                      : active
                      ? "bg-orange-500 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {complete ? "✓" : stepNumber}
                </div>

                <span
                  className={`text-xs mt-2 text-center
                  ${active ? "text-orange-500 font-medium" : "text-gray-500"}`}
                >
                  {step}
                </span>

              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`flex-1 h-[2px] mx-3
                  ${complete ? "bg-green-500" : "bg-gray-200"}`}
                />
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";

interface MultiStepFormStep {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface MultiStepFormProps {
  steps: MultiStepFormStep[];
}

export function MultiStepForm({
  steps,
}: Readonly<MultiStepFormProps>): React.JSX.Element {
  const [currentStep, setCurrentStep] = useState(0);

  if (steps.length === 0) {
    return <div className="text-sm text-muted-foreground">No steps configured yet.</div>;
  }

  const activeStep = steps[currentStep] ?? steps[0]!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {steps.map((step, index) => (
          <button
            key={step.id}
            type="button"
            onClick={() => setCurrentStep(index)}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              index === currentStep
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {step.title}
          </button>
        ))}
      </div>
      <div>{activeStep.content}</div>
    </div>
  );
}

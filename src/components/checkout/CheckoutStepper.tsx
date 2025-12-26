'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface Step {
    id: string;
    name: string;
}

interface CheckoutStepperProps {
    steps: Step[];
    currentStep: number;
}

export function CheckoutStepper({ steps, currentStep }: CheckoutStepperProps) {
    return (
        <div className="w-full py-6">
            <div className="flex items-center justify-center">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        {/* Step Circle */}
                        <div className="flex flex-col items-center relative z-10">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${index < currentStep
                                        ? 'bg-green-700 border-green-700 text-white'
                                        : index === currentStep
                                            ? 'bg-white border-green-700 text-green-700 shadow-md ring-4 ring-green-50'
                                            : 'bg-white border-gray-200 text-gray-400'
                                    }`}
                            >
                                {index < currentStep ? (
                                    <Check className="h-5 w-5" />
                                ) : (
                                    <span className="text-sm font-bold">{index + 1}</span>
                                )}
                            </div>
                            <span
                                className={`absolute -bottom-8 text-[10px] md:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-300 ${index === currentStep ? 'text-green-700' : 'text-gray-400'
                                    }`}
                            >
                                {step.name}
                            </span>
                        </div>

                        {/* Connecting Line */}
                        {index < steps.length - 1 && (
                            <div className="w-12 md:w-24 h-1 bg-gray-200 mx-2 -mt-4">
                                <div
                                    className="h-full bg-green-700 transition-all duration-500"
                                    style={{ width: index < currentStep ? '100%' : '0%' }}
                                ></div>
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>
            <div className="h-8"></div> {/* Spacer for bottom labels */}
        </div>
    );
}

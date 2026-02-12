import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Image, FileText, Play, ArrowLeft, ArrowRight } from 'lucide-react';

const Instructions: React.FC = () => {
    const navigate = useNavigate();

    const steps = [
        {
            icon: <Image className="w-8 h-8 text-primary-600" />,
            title: "Step 1: Upload MRI",
            description: "Upload a brain MRI scan in .jpg, .jpeg, or .png format. Ensure the image is clear and provides a good view of the brain structure."
        },
        {
            icon: <FileText className="w-8 h-8 text-primary-600" />,
            title: "Step 2: Upload Lifestyle Data",
            description: "Upload lifestyle information such as age, education, and health metrics. This helps provide context for the staging."
        },
        {
            icon: <Play className="w-8 h-8 text-primary-600" />,
            title: "Step 3: Run Prediction",
            description: "Click the 'Predict' button. Our AI model will process the data and display the results along with explainability maps."
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 lg:text-4xl">How to use MindTracker</h2>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-slate-600 px-2 sm:px-0">Follow these simple steps to get an AI-powered Alzheimer's stage detection.</p>
            </div>

            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6 bg-white rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex-shrink-0 bg-primary-50 rounded-xl w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mx-auto sm:mx-0">
                            {step.icon}
                        </div>
                        <div className="text-center sm:text-left">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 sm:mt-12 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <button
                    onClick={() => navigate('/')}
                    className="btn-secondary flex items-center justify-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Go Back
                </button>
                <button
                    onClick={() => navigate('/predict')}
                    className="btn-primary flex items-center justify-center gap-2"
                >
                    Proceed to Predict
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default Instructions;

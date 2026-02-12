import React from 'react';
import { Link } from 'react-router-dom';
import { MousePointer2, ShieldCheck, Activity, ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
    return (
        <div className="relative overflow-hidden">
            {/* Home Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <div className="text-center lg:text-left px-2 sm:px-0">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                            Predicting the <span className="text-primary-600">Future of Brain Health</span>
                        </h1>
                        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0">
                            MindTracker uses advanced multimodal AI to detect Alzheimer's stages by analyzing MRI scans and lifestyle data. Get precise, explainable insights in seconds.
                        </p>
                        <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0">
                            <Link to="/instructions" className="btn-primary flex items-center justify-center gap-2 text-base sm:text-lg px-6 sm:px-8 py-3">
                                Get Started
                                <ChevronRight className="w-5 h-5" />
                            </Link>
                            <Link to="/predict" className="btn-secondary flex items-center justify-center py-3 px-6 sm:px-8">
                                Try Prediction
                            </Link>
                        </div>
                    </div>

                    <div className="relative flex justify-center lg:justify-end mt-8 lg:mt-0">
                        <div className="absolute -inset-4 bg-primary-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                        <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md animate-float px-4 sm:px-0">
                            <img
                                src="/src/assets/hero-brain.png"
                                alt="Brain Visualization"
                                className="w-full h-auto drop-shadow-2xl rounded-3xl"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-white py-12 sm:py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100">
                            <div className="bg-primary-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-primary-600">
                                <MousePointer2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Easy to Use</h3>
                            <p className="text-sm sm:text-base text-slate-600">Simply upload an MRI image and lifestyle Data to get started.</p>
                        </div>
                        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100">
                            <div className="bg-primary-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-primary-600">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Explainable AI</h3>
                            <p className="text-sm sm:text-base text-slate-600">Receive Grad-CAM heatmaps and SHAP importance for transparent results.</p>
                        </div>
                        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-100">
                            <div className="bg-primary-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-primary-600">
                                <Activity className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Multi-Stage Analysis</h3>
                            <p className="text-sm sm:text-base text-slate-600">Categorizes Alzheimer's from NonDemented to ModerateDemented.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;

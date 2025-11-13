import React, { useState } from 'react';
import { WeeklyPlan, DayPlan } from '../types';

interface ContentPlanDisplayProps {
    plan: WeeklyPlan;
}

interface DayCardProps {
    dayPlan: DayPlan;
    index: number;
}

const DayCard: React.FC<DayCardProps> = ({ dayPlan, index }) => {
    const [isOpen, setIsOpen] = useState(index === 0); // Open the first day by default

    const platformIcons: { [key: string]: string } = {
        instagram: 'fab fa-instagram',
        tiktok: 'fab fa-tiktok',
        youtube: 'fab fa-youtube',
        twitter: 'fab fa-twitter',
        facebook: 'fab fa-facebook',
        linkedin: 'fab fa-linkedin',
    };
    
    const icon = platformIcons[dayPlan.platform.toLowerCase()] || 'fas fa-bullhorn';

    return (
        <div className="border border-gray-700 bg-gray-800/60 rounded-xl overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 text-left"
            >
                <div className="flex items-center gap-4">
                    <span className="text-indigo-400 font-bold">{dayPlan.day}</span>
                    <i className={`${icon} text-xl text-gray-400`}></i>
                    <h3 className="font-semibold text-white">{dayPlan.idea}</h3>
                </div>
                <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            {isOpen && (
                <div className="p-5 border-t border-gray-700 bg-gray-900/50">
                    <div className="grid md:grid-cols-2 gap-6 text-gray-300">
                        <div>
                            <h4 className="font-semibold text-purple-400 mb-2">Formato</h4>
                            <p className="bg-gray-800 rounded px-2 py-1 inline-block text-sm">{dayPlan.format}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-purple-400 mb-2">Llamada a la Acción (CTA)</h4>
                            <p>{dayPlan.cta}</p>
                        </div>
                        <div className="md:col-span-2">
                            <h4 className="font-semibold text-purple-400 mb-2">Guion/Esquema</h4>
                            <ul className="list-disc list-inside space-y-2 pl-2">
                                {dayPlan.script_outline.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


const ContentPlanDisplay: React.FC<ContentPlanDisplayProps> = ({ plan }) => {
    return (
        <div className="max-w-4xl mx-auto space-y-4 animate-fade-in">
             <style>{`
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            <h2 className="text-2xl font-bold text-center mb-6 text-white">Tu Plan de Contenido para 7 Días</h2>
            {plan.map((dayPlan, index) => (
                <DayCard key={index} dayPlan={dayPlan} index={index} />
            ))}
        </div>
    );
};

export default ContentPlanDisplay;
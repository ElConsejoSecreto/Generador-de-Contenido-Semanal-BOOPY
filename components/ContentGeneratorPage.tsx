import React, { useState } from 'react';
import { generateContentPlan, generateIdeaFromImage } from '../services/geminiService';
import { WeeklyPlan } from '../types';
import ContentPlanDisplay from './ContentPlanDisplay';

const LoadingSpinner: React.FC<{text: string}> = ({ text }) => (
    <div className="flex flex-col items-center justify-center space-y-4 my-8">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
        <p className="text-lg text-gray-300">{text}</p>
        <p className="text-sm text-gray-500">Esto puede tardar un momento. ¡BOOPY está pensando!</p>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: string; children: React.ReactNode }> = ({ active, onClick, icon, children }) => (
    <button
        onClick={onClick}
        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 font-semibold rounded-t-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-pink-500 ${
            active ? 'bg-gray-800/70 text-white' : 'bg-gray-900/50 text-gray-400 hover:bg-gray-800/50'
        }`}
    >
        <i className={`fas ${icon}`}></i>
        {children}
    </button>
);


const ContentGeneratorPage: React.FC = () => {
    // State for weekly plan generator
    const [niche, setNiche] = useState('');
    const [product, setProduct] = useState('');
    const [plan, setPlan] = useState<WeeklyPlan | null>(null);
    const [isPlanLoading, setIsPlanLoading] = useState(false);
    const [planError, setPlanError] = useState<string | null>(null);

    // State for image idea generator
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imagePrompt, setImagePrompt] = useState('');
    const [idea, setIdea] = useState<string | null>(null);
    const [isIdeaLoading, setIsIdeaLoading] = useState(false);
    const [ideaError, setIdeaError] = useState<string | null>(null);

    // State for UI mode
    const [mode, setMode] = useState<'plan' | 'image'>('plan');

    const handlePlanSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!niche || !product) {
            setPlanError('Por favor, completa los campos de nicho y producto.');
            return;
        }
        setIsPlanLoading(true);
        setPlanError(null);
        setPlan(null);
        try {
            const result = await generateContentPlan(niche, product);
            setPlan(result);
        } catch (err) {
            setPlanError(err instanceof Error ? err.message : 'Ocurrió un error desconocido.');
        } finally {
            setIsPlanLoading(false);
        }
    };
    
    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve((reader.result as string).split(',')[1]);
            reader.onerror = error => reject(error);
        });
    };
    
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleIdeaSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!imageFile) {
            setIdeaError('Por favor, sube una imagen.');
            return;
        }
        setIsIdeaLoading(true);
        setIdeaError(null);
        setIdea(null);
        try {
            const base64Data = await fileToBase64(imageFile);
            const result = await generateIdeaFromImage(base64Data, imageFile.type, imagePrompt);
            setIdea(result);
        } catch (err) {
            setIdeaError(err instanceof Error ? err.message : 'Ocurrió un error desconocido.');
        } finally {
            setIsIdeaLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="text-center mb-10">
                 <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center gap-3">
                    <i className="fas fa-robot"></i> BOOPY
                </h1>
                <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
                    Tu copiloto de contenido IA. Define tu estrategia y crea ideas a partir de imágenes.
                </p>
            </header>

            <div className="max-w-2xl mx-auto">
                <div className="flex">
                    <TabButton active={mode === 'plan'} onClick={() => setMode('plan')} icon="fa-calendar-week">
                        Plan Semanal
                    </TabButton>
                    <TabButton active={mode === 'image'} onClick={() => setMode('image')} icon="fa-image">
                        Idea desde Imagen
                    </TabButton>
                </div>
                
                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-b-2xl shadow-xl border border-gray-700 border-t-0">
                    {mode === 'plan' ? (
                        <form onSubmit={handlePlanSubmit} className="space-y-6">
                           <div>
                                <label htmlFor="niche" className="block text-sm font-medium text-gray-300 mb-2">Tu Nicho</label>
                                <input id="niche" type="text" value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="Ej: Decoración sostenible para millennials" className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" disabled={isPlanLoading} />
                           </div>
                           <div>
                                <label htmlFor="product" className="block text-sm font-medium text-gray-300 mb-2">Producto/Servicio que Vendes</label>
                                <input id="product" type="text" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="Ej: Macetas de cerámica hechas a mano" className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition" disabled={isPlanLoading} />
                           </div>
                           <button type="submit" disabled={isPlanLoading} className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
                               {isPlanLoading ? 'Creando Tu Plan...' : 'Generar Plan Semanal'}
                           </button>
                        </form>
                    ) : (
                        <form onSubmit={handleIdeaSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="imageUpload" className="block text-sm font-medium text-gray-300 mb-2">Sube una Imagen</label>
                                <input id="imageUpload" type="file" accept="image/*" onChange={handleImageChange} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-100 file:text-pink-700 hover:file:bg-pink-200 transition" disabled={isIdeaLoading} />
                            </div>
                            {imagePreview && <img src={imagePreview} alt="Preview" className="mt-4 rounded-lg max-h-60 w-auto mx-auto shadow-lg" />}
                            <div>
                                <label htmlFor="imagePrompt" className="block text-sm font-medium text-gray-300 mb-2">Contexto Adicional (Opcional)</label>
                                <input id="imagePrompt" type="text" value={imagePrompt} onChange={(e) => setImagePrompt(e.target.value)} placeholder="Ej: Cómo puedo promocionar este producto?" className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition" disabled={isIdeaLoading} />
                            </div>
                            <button type="submit" disabled={isIdeaLoading} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
                                {isIdeaLoading ? 'Analizando Imagen...' : 'Generar Idea de Contenido'}
                            </button>
                        </form>
                    )}
                </div>
            </div>

            <div className="mt-12">
                {isPlanLoading && <LoadingSpinner text="Generando tu estrategia semanal..." />}
                {planError && <div className="text-center bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg max-w-2xl mx-auto">{planError}</div>}
                {plan && <ContentPlanDisplay plan={plan} />}

                {isIdeaLoading && <LoadingSpinner text="Creando una idea brillante..." />}
                {ideaError && <div className="text-center bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg max-w-2xl mx-auto">{ideaError}</div>}
                {idea && (
                    <div className="max-w-2xl mx-auto bg-gray-800/60 p-6 rounded-2xl shadow-xl border border-gray-700 whitespace-pre-wrap font-mono text-gray-300 animate-fade-in">
                        <h2 className="text-2xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">¡Aquí tienes tu idea!</h2>
                        {idea}
                    </div>
                )}
                
                {!isPlanLoading && !planError && !plan && !isIdeaLoading && !ideaError && !idea && (
                    <div className="text-center text-gray-500 mt-16 animate-fade-in">
                        <i className="fas fa-magic text-4xl mb-4"></i>
                        <p>Tu contenido mágico aparecerá aquí.</p>
                    </div>
                )}
            </div>
             <style>{`
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default ContentGeneratorPage;
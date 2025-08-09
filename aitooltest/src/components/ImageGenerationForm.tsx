'use client';

import { useState } from 'react';
import { ImageGenerationFormProps, ImageGenerationOptions } from '../lib/types';

export default function ImageGenerationForm({ onGenerate, isLoading }: ImageGenerationFormProps) {
  const [prompt, setPrompt] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [options, setOptions] = useState<ImageGenerationOptions>({
    image_dimensions: '1024x1024',
    num_inference_steps: 28,
    guidance_scale: 7.5,
    scheduler: 'DPMSolverMultistep',
    negative_prompt: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt.trim(), options);
    }
  };

  const updateOption = (key: keyof ImageGenerationOptions, value: any) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const dimensionOptions = [
    { value: '1024x1024', label: '1024x1024 (Square)' },
    { value: '1024x1536', label: '1024x1536 (Portrait)' },
    { value: '1536x1024', label: '1536x1024 (Landscape)' },
  ];



  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Generate Your Image</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Prompt Input */}
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Describe your image
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A majestic dragon flying over a medieval castle at sunset, digital art style..."
            className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500"
            disabled={isLoading}
            required
          />
          <p className="text-sm text-gray-500 mt-1">
            Be as detailed as possible for better results
          </p>
        </div>

        {/* Advanced Options Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center text-sm font-medium text-purple-600 hover:text-purple-700"
          >
            <span>{showAdvanced ? 'Hide' : 'Show'} Advanced Options</span>
            <svg
              className={`ml-2 w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Advanced Options */}
        {showAdvanced && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            {/* Image Dimensions */}
            <div>
              <label htmlFor="dimensions" className="block text-sm font-medium text-gray-700 mb-2">
                Image Dimensions
              </label>
              <select
                id="dimensions"
                value={options.image_dimensions}
                onChange={(e) => updateOption('image_dimensions', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900"
                disabled={isLoading}
              >
                {dimensionOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Inference Steps */}
            <div>
              <label htmlFor="steps" className="block text-sm font-medium text-gray-700 mb-2">
                Inference Steps: {options.num_inference_steps}
              </label>
              <input
                type="range"
                id="steps"
                min="20"
                max="50"
                step="2"
                value={options.num_inference_steps}
                onChange={(e) => updateOption('num_inference_steps', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                disabled={isLoading}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>20 (Fast)</span>
                <span>50 (Quality)</span>
              </div>
            </div>

            {/* Guidance Scale */}
            <div>
              <label htmlFor="guidance" className="block text-sm font-medium text-gray-700 mb-2">
                Guidance Scale: {options.guidance_scale}
              </label>
              <input
                type="range"
                id="guidance"
                min="1"
                max="20"
                step="0.5"
                value={options.guidance_scale}
                onChange={(e) => updateOption('guidance_scale', parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                disabled={isLoading}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1 (Creative)</span>
                <span>20 (Precise)</span>
              </div>
            </div>



            {/* Negative Prompt */}
            <div>
              <label htmlFor="negative-prompt" className="block text-sm font-medium text-gray-700 mb-2">
                Negative Prompt (what to avoid)
              </label>
              <textarea
                id="negative-prompt"
                value={options.negative_prompt}
                onChange={(e) => updateOption('negative_prompt', e.target.value)}
                placeholder="blurry, low quality, distorted, ugly..."
                className="w-full h-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-500"
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 focus:ring-4 focus:ring-purple-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Image...
            </div>
          ) : (
            'Generate Image'
          )}
        </button>
      </form>
    </div>
  );
} 
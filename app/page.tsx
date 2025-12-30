'use client';

import { useState } from 'react';

const domainOptions = [
  { label: 'ADS Tigray (Vercel)', value: 'ads-tigray.vercel.app' },
  { label: 'AneniTigray.org', value: 'www.anenitigray.org' },
  { label: 'DungoEnergy.org', value: 'dungoenergy.org' },
  { label: 'Dungo Energy (Vercel)', value: 'dungo-energy.vercel.app' },
  { label: 'Dungo Energy Deployment', value: 'dungo-energy-42s4tqk9w-yoseph-berhanes-projects.vercel.app' },
  { label: 'Ternafit.org', value: 'ternafit.org' },
  { label: 'Ternafit Pages', value: 'ternafit-website.pages.dev' },
  { label: 'Ternafit Deployment', value: '53f4e91b.ternafit-website.pages.dev' },
  { label: 'AneniTigray Deployment', value: 'ads-tigray-lrs0zt8zw-yoseph-berhanes-projects.vercel.app' },
];

export default function Home() {
  const [title, setTitle] = useState('Ternafit');
  const [description, setDescription] = useState('Supporting the Tigrean community through information, awareness, and action');
  const [bgColor, setBgColor] = useState('#8b0000');
  const [textColor, setTextColor] = useState('#ffffff');
  const [domain, setDomain] = useState(domainOptions[0]?.value ?? '');
  const [imageUrl, setImageUrl] = useState('');

  const generateImage = () => {
    const params = new URLSearchParams({
      title,
      description,
      bgColor,
      textColor,
    });
    const url = `/api/og?${params.toString()}`;
    setImageUrl(url);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-5xl font-bold mb-2 text-gray-800">🖼️ OG Image Generator</h1>
        <p className="text-xl text-gray-600 mb-8">Create dynamic Open Graph images for social media</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-700 border-b-2 border-blue-500 pb-2">
              Customize Your Image
            </h2>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                placeholder="Enter title"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                placeholder="Enter description"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Background Color
                </label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer border-2 border-gray-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Text Color
                </label>
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-full h-12 rounded-lg cursor-pointer border-2 border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Deployment Domain (used in preview link)
              </label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
              >
                {domainOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.value})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={generateImage}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all"
            >
              Generate Image
            </button>

            {/* Quick Examples */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Examples:</h3>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setTitle('Ternafit');
                    setDescription('Supporting the Tigrean community through information, awareness, and action');
                    setBgColor('#8b0000');
                    setTextColor('#ffffff');
                    setTimeout(generateImage, 100);
                  }}
                  className="w-full text-left px-4 py-2 bg-red-50 hover:bg-red-100 rounded-lg transition text-sm border border-red-200"
                >
                  <span className="font-semibold">Ternafit</span> - Community & Advocacy
                </button>
                <button
                  onClick={() => {
                    setTitle('Dungo Energy');
                    setDescription('Clean energy solutions for sustainable communities');
                    setBgColor('#00566b');
                    setTextColor('#ffffff');
                    setTimeout(generateImage, 100);
                  }}
                  className="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg transition text-sm border border-blue-200"
                >
                  <span className="font-semibold">Dungo Energy</span> - Solar & Innovation
                </button>
                <button
                  onClick={() => {
                    setTitle('Aneni Tigray');
                    setDescription('Raising awareness and amplifying the voice of Tigray');
                    setBgColor('#000000');
                    setTextColor('#f5c542');
                    setTimeout(generateImage, 100);
                  }}
                  className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm border border-gray-300"
                >
                  <span className="font-semibold">Aneni Tigray</span> - Awareness & Voice
                </button>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700 border-b-2 border-blue-500 pb-2">
              Preview
            </h2>
            
            {imageUrl ? (
              <>
                <div className="border-4 border-gray-200 rounded-lg overflow-hidden shadow-lg">
                  <img 
                    src={imageUrl} 
                    alt="OG Image Preview" 
                    className="w-full"
                  />
                </div>
                
                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Generated URL:</p>
                  <code className="text-xs text-gray-800 break-all block">{domain ? `https://${domain}${imageUrl}` : imageUrl}</code>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm font-semibold text-gray-700 mb-2">💡 Usage in HTML:</p>
                  <code className="text-xs text-gray-800 block whitespace-pre-wrap">
                    {`<meta property="og:image" content="https://${domain}${imageUrl}" />`}
                  </code>
                </div>
              </>
            ) : (
              <div className="border-4 border-dashed border-gray-300 rounded-lg h-64 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <p className="text-lg mb-2">👆 Click &quot;Generate Image&quot; to preview</p>
                  <p className="text-sm">Customize the options on the left first</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Documentation Section */}
        <div className="mt-12 pt-8 border-t-2 border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">📖 Documentation</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Parameters</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><code className="bg-white px-2 py-1 rounded">title</code> - Main heading text</li>
                <li><code className="bg-white px-2 py-1 rounded">description</code> - Subtitle text</li>
                <li><code className="bg-white px-2 py-1 rounded">bgColor</code> - Background color (hex)</li>
                <li><code className="bg-white px-2 py-1 rounded">textColor</code> - Text color (hex)</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Image Specs</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><strong>Dimensions:</strong> 1200 × 630 pixels</li>
                <li><strong>Format:</strong> PNG</li>
                <li><strong>Aspect Ratio:</strong> 1.91:1</li>
                <li><strong>Runtime:</strong> Edge (super fast!)</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-orange-400 mb-6">
            <h3 className="font-semibold text-lg mb-3 text-gray-800">✅ Test Your OG Images</h3>
            <p className="text-sm text-gray-700 mb-3">
              Always validate OG images before going live. These tools show exactly what users will see:
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://developers.facebook.com/tools/debug/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Facebook Sharing Debugger
                </a>
                <span className="text-gray-600"> - Clear cache & see FB/Meta preview</span>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/post-inspector/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  LinkedIn Post Inspector
                </a>
                <span className="text-gray-600"> - Professional preview validation</span>
              </li>
              <li>
                <a 
                  href="https://cards-dev.twitter.com/validator" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  X (Twitter) Card Validator
                </a>
                <span className="text-gray-600"> - Test Twitter cards</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h3 className="font-semibold text-lg mb-3 text-gray-800">💡 Pro Tips</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✅ <strong>URL Encoding:</strong> Always encode special characters (spaces → +, # → %23)</li>
              <li>✅ <strong>Per-Page OGs:</strong> Set unique OG images for each page, not just homepage</li>
              <li>❌ <strong>Keep it Simple:</strong> OG images are glanced at for ~1.5 seconds - don&apos;t overload text</li>
              <li>✅ <strong>Contrast Matters:</strong> High contrast = readable thumbnails on all platforms</li>
              <li>✅ <strong>Cache Busting:</strong> Add ?v=2 to URL if you need to force social media to refresh</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

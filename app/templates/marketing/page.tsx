'use client';

import { useState } from 'react';
import Navbar from "@/components/layout/navbar";
import { Copy, Loader2 } from "lucide-react";

export default function MarketingTemplate() {
  const [productName, setProductName] = useState('');
  const [benefit, setBenefit] = useState('');
  const [audience, setAudience] = useState('');
  const [offer, setOffer] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setGeneratedEmail('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateType: 'marketing',
          inputs: {
            productName,
            benefit,
            audience,
            offer,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate email');
      }

      setGeneratedEmail(data.email);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Navbar variant="dark" />
      <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-500 to-pink-500 p-8 pt-24">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-semibold text-white tracking-tight">
              Marketing Email
            </h1>
            <p className="text-white/80 mt-2">
              Create compelling marketing emails that convert
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-lg shadow-xl p-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Product/Service Name */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Product/Service Name
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="EmailGenius"
                  className="w-full border border-zinc-300 rounded-lg p-3 text-base focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Key Benefit */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Key Benefit
                </label>
                <textarea
                  value={benefit}
                  onChange={(e) => setBenefit(e.target.value)}
                  placeholder="Write emails 10x faster with AI"
                  className="w-full border border-zinc-300 rounded-lg p-3 text-base focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none h-24"
                />
              </div>

              {/* Target Audience */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Target Audience
                </label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="Busy entrepreneurs"
                  className="w-full border border-zinc-300 rounded-lg p-3 text-base focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Offer/CTA */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Offer/CTA
                </label>
                <input
                  type="text"
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                  placeholder="Try free for 7 days"
                  className="w-full border border-zinc-300 rounded-lg p-3 text-base focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Generate Button */}
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading || !productName || !benefit}
                className="w-full bg-linear-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Email'
                )}
              </button>
            </form>
          </div>

          {/* Results Area */}
          <div className="mt-8 bg-white/90 rounded-lg shadow-xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-zinc-800">
                Generated Email
              </h2>
              {generatedEmail && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors text-sm font-medium text-zinc-700"
                >
                  <Copy className="w-4 h-4" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                {error}
              </div>
            )}

            {generatedEmail ? (
              <div className="bg-white rounded-lg border border-zinc-200 p-6">
                <pre className="whitespace-pre-wrap font-sans text-zinc-700 leading-relaxed">
                  {generatedEmail}
                </pre>
              </div>
            ) : (
              <p className="text-zinc-400 text-center py-12">
                Your AI-generated email will appear here...
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

'use client';

export default function Hero() {
  const scrollToTemplates = () => {
    document.getElementById('templates')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section className="py-20 md:py-32 px-8 text-center">
      <div className="max-w-5xl mx-auto">
        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="bg-linear-to-r from-purple-600 via-blue-500 to-pink-500 bg-clip-text text-transparent">
            Write Better Emails with AI
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-zinc-600 mb-8 max-w-2xl mx-auto">
          Generate professional cold outreach, follow-up, and marketing emails in seconds
        </p>

        {/* CTA Button */}
        <button
          onClick={scrollToTemplates}
          className="bg-linear-to-r from-purple-600 to-pink-500 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}

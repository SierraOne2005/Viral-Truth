import Background from "./Background";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background with particles */}
      <Background />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xl font-semibold mb-6 tagline-gradient fade-in fade-in-delay-1">
          Empowering Doctors, Fostering Healthcare
        </p>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-tight mb-8 fade-in fade-in-delay-2">
          <span className="gradient-text">Know Before It Happens,</span> <br />
          Save A Life.
        </h1>

        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-600 fade-in fade-in-delay-3">
          Gain clarity when the cause of death isn't clear. VitalTruth offers a respectful, evidence driven process to learn what really happened, helping families and medical professionals understand the cause and protect community health.
        </p>

        <div className="mt-12 fade-in fade-in-delay-4">
          <a
            href="#ai-assistant"
            className="neon-cta group inline-flex items-center gap-3 text-white py-4 px-10 rounded-full text-lg font-bold"
          >
            <span className="material-symbols-outlined transition-transform duration-300 group-hover:rotate-12">
              psychology
            </span>
            Try It Yourself
          </a>
        </div>
      </div>
    </section>
  );
}

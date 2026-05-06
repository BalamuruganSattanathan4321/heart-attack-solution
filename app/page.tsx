export default function HeartAttackSolutionWebsite() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(236,72,153,0.25),transparent_30%)]"></div>

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-300 px-4 py-2 rounded-full text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              AI Healthcare Innovation
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Heart Attack
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500">
                Solution
              </span>
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
              Advanced AI-powered cardiac monitoring and prediction platform using Jetson Nano, IoT sensors, deep learning, and AWS cloud integration for real-time healthcare intelligence.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-r from-red-500 to-pink-600 px-8 py-4 rounded-2xl font-semibold shadow-2xl hover:scale-105 transition-all duration-300">
                Explore Innovation
              </button>

              <button className="border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition-all duration-300">
                AI Healthcare Platform
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 blur-3xl opacity-20 rounded-full"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-4xl font-black text-red-400">98%</h3>
                  <p className="text-slate-300 mt-2">Prediction Accuracy</p>
                </div>

                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-4xl font-black text-pink-400">24/7</h3>
                  <p className="text-slate-300 mt-2">Live Monitoring</p>
                </div>

                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-4xl font-black text-red-400">1D-CNN</h3>
                  <p className="text-slate-300 mt-2">Deep ECG Analysis</p>
                </div>

                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h3 className="text-4xl font-black text-pink-400">AWS</h3>
                  <p className="text-slate-300 mt-2">Cloud Integration</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">About CardioGuard AI</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              CardioGuard is an intelligent healthcare platform designed to reduce sudden cardiac emergencies through AI-powered early risk prediction and remote patient monitoring.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:translate-y-[-8px] transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center text-2xl mb-6">
                ❤️
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Detection</h3>
              <p className="text-slate-400 leading-relaxed">
                Continuous ECG and SpO2 monitoring using medical sensors with AI-driven cardiac risk prediction.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:translate-y-[-8px] transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center text-2xl mb-6">
                ⚡
              </div>
              <h3 className="text-2xl font-bold mb-4">Edge AI Processing</h3>
              <p className="text-slate-400 leading-relaxed">
                Real-time preprocessing, filtering, normalization, and inference powered by NVIDIA Jetson Nano.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:translate-y-[-8px] transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center text-2xl mb-6">
                ☁️
              </div>
              <h3 className="text-2xl font-bold mb-4">Cloud Healthcare</h3>
              <p className="text-slate-400 leading-relaxed">
                AWS IoT Core, Lambda, SNS, and cloud dashboards enable scalable remote healthcare infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="px-6 py-24 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">AI Healthcare System Architecture</h2>
            <p className="text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed">
              Multi-layer healthcare intelligence platform integrating biomedical sensors, edge AI computing, deep learning, and cloud-based emergency response systems.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="bg-black/30 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm">
              <h3 className="text-3xl font-bold mb-8">Core Workflow</h3>

              <div className="space-y-8">
                <div>
                  <h4 className="text-2xl font-semibold text-red-400 mb-2">1. Sensor Input Layer</h4>
                  <p className="text-slate-400">AD8232 ECG sensors and MAX30102 SpO2 sensors continuously acquire physiological signals from patients in real-time.</p>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-pink-400 mb-2">2. Data Transfer & Preprocessing</h4>
                  <p className="text-slate-400">USB serial communication transfers ECG, HR, and SpO2 signals into the Jetson Nano for preprocessing and normalization.</p>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-red-400 mb-2">3. Edge AI Analytics</h4>
                  <p className="text-slate-400">1D-CNN and LSTM neural networks analyze cardiac patterns and classify patient risk levels as Low, Medium, or Critical.</p>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-pink-400 mb-2">4. AWS Cloud Integration</h4>
                  <p className="text-slate-400">AWS IoT Core, SNS alerts, Lambda automation, and dashboards enable secure cloud-connected healthcare services.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
                <h3 className="text-4xl font-black text-red-400 mb-3">ECG</h3>
                <p className="text-slate-400">Biomedical waveform acquisition and cardiac analysis.</p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
                <h3 className="text-4xl font-black text-pink-400 mb-3">SpO2</h3>
                <p className="text-slate-400">Blood oxygen saturation monitoring and patient vitals tracking.</p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
                <h3 className="text-4xl font-black text-red-400 mb-3">Jetson</h3>
                <p className="text-slate-400">GPU-accelerated embedded AI inference platform.</p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
                <h3 className="text-4xl font-black text-pink-400 mb-3">TensorRT</h3>
                <p className="text-slate-400">Optimized low-latency AI processing for real-time prediction.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Founding Team</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Balamurugan S',
                role: 'Founder & Technical Lead',
                bio: 'AI and embedded systems developer focused on intelligent healthcare technologies and predictive diagnostics.'
              },
              {
                name: 'Ashruthi V',
                role: 'Co-Founder & Research Lead',
                bio: 'Healthcare innovation researcher supporting AI medical system development and analysis.'
              },
              {
                name: 'Dhivyamangai G',
                role: 'Co-Founder & Operations Lead',
                bio: 'Operations and implementation lead coordinating healthcare deployment and system management.'
              }
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm hover:scale-105 transition-all duration-300"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-red-500 to-pink-600 mx-auto mb-6"></div>
                <h3 className="text-3xl font-bold mb-2">{member.name}</h3>
                <p className="text-red-400 font-semibold mb-4">{member.role}</p>
                <p className="text-slate-400 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-red-600 to-pink-600 rounded-[3rem] p-12 text-center shadow-2xl">
          <h2 className="text-5xl font-black mb-6">Transforming Preventive Healthcare with AI</h2>

          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 leading-relaxed">
            CardioGuard combines biomedical sensing, embedded edge AI, cloud infrastructure, and predictive analytics to build the next generation of intelligent cardiac healthcare systems.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12 text-left">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold mb-4">🎯 Mission</h3>
              <p className="text-white/90 leading-relaxed">
                Reduce sudden cardiac emergencies through affordable AI-driven early prediction and monitoring systems.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold mb-4">🚀 Innovation Impact</h3>
              <p className="text-white/90 leading-relaxed">
                Deliver scalable smart healthcare infrastructure for hospitals, ambulances, clinics, and remote healthcare networks.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold mb-4">🌍 Global Vision</h3>
              <p className="text-white/90 leading-relaxed">
                Build globally accessible AI healthcare systems capable of supporting real-time emergency response and monitoring.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-lg">
            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/10">
              📍 Chennai, India
            </div>

            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/10">
              📧 biosyncsolution@gmail.com
            </div>

            <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/10">
              ❤️ AI-Powered Cardiac Intelligence
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff22] text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Discord Productivity
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-generate meeting minutes<br />from Discord voice channels
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          MeetingBot joins your Discord voice channels, transcribes conversations with Whisper, and delivers structured notes with action items — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* How it works */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">How it works</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { step: "1", title: "Connect Discord", desc: "Authenticate with Discord and invite MeetingBot to your server in seconds." },
            { step: "2", title: "Pick channels", desc: "Choose which voice channels to monitor. The bot joins automatically when members are active." },
            { step: "3", title: "Get minutes", desc: "Receive structured notes with summaries, decisions, and action items after every session." }
          ].map((item) => (
            <div key={item.step} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-[#58a6ff] font-bold text-lg mb-2">{item.step}</div>
              <div className="text-white font-semibold mb-1">{item.title}</div>
              <div className="text-[#8b949e] text-sm">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold mb-1">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for your community</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              "Unlimited voice channel recordings",
              "AI-generated meeting minutes",
              "Action item extraction",
              "Up to 5 Discord servers",
              "30-day transcript history",
              "Email delivery of notes"
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Does the bot record without permission?",
              a: "No. MeetingBot only joins channels when explicitly configured by a server admin, and members are notified when recording is active."
            },
            {
              q: "How accurate is the transcription?",
              a: "We use OpenAI Whisper, which achieves near-human accuracy for clear audio. Quality depends on microphone setup and background noise."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, cancel anytime from your billing portal. You keep access until the end of your billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} MeetingBot. All rights reserved.
      </footer>
    </main>
  );
}

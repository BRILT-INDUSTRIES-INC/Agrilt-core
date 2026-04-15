export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-[#ededed]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-[#c9a84c]">Agrilt</span>
              <span className="text-white/60 font-light"> Systems</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
            <a href="#features" className="hover:text-[#c9a84c] transition-colors duration-300">Features</a>
            <a href="#how-it-works" className="hover:text-[#c9a84c] transition-colors duration-300">How It Works</a>
            <a href="#about" className="hover:text-[#c9a84c] transition-colors duration-300">About</a>
            <a
              href="#hero"
              className="ml-4 px-5 py-2 bg-[#c9a84c] text-[#0a0a0a] font-semibold rounded-full hover:bg-[#dfc373] transition-colors duration-300"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-20 overflow-hidden"
      >
        {/* Background gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2d6a4f]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="animate-fade-in-up text-[#c9a84c] text-sm tracking-[0.3em] uppercase font-semibold mb-6">
            Decentralized Agricultural Marketplace
          </p>
          <h1 className="animate-fade-in-up-delay-1 text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-8">
            The Future of Agriculture
            <br />
            <span className="text-[#c9a84c] gold-glow">is Decentralized</span>
          </h1>
          <p className="animate-fade-in-up-delay-2 text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed">
            Agrilt Systems connects farmers directly to global buyers through
            blockchain-powered smart contracts, transparent pricing, and
            end-to-end supply chain tracking.
          </p>
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#features"
              className="px-8 py-4 bg-[#c9a84c] text-[#0a0a0a] font-semibold rounded-full text-lg hover:bg-[#dfc373] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
            >
              Join the Marketplace
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-4 border border-white/20 text-white/80 font-semibold rounded-full text-lg hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase font-semibold mb-4">
              Why Agrilt
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Built for the Modern
              <span className="text-[#c9a84c]"> Agricultural Economy</span>
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              A next-generation platform designed to eliminate middlemen, reduce
              waste, and empower producers with fair, transparent market access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
                  </svg>
                ),
                title: "Direct Farm-to-Market",
                description:
                  "Eliminate intermediaries and connect producers directly with buyers worldwide, ensuring maximum value for every harvest.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                  </svg>
                ),
                title: "Transparent Pricing",
                description:
                  "Real-time market data and open price discovery ensure fair compensation for producers and competitive rates for buyers.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                  </svg>
                ),
                title: "Smart Contract Settlements",
                description:
                  "Automated, trustless payment processing through blockchain smart contracts. Funds are released only when delivery is confirmed.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.264.26-2.467.73-3.56" />
                  </svg>
                ),
                title: "Global Reach",
                description:
                  "Access international markets from anywhere. Our decentralized network spans continents, connecting East African farms to global demand.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group gradient-border rounded-2xl p-8 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] mb-6 group-hover:bg-[#c9a84c]/20 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-[#c9a84c] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/40 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase font-semibold mb-4">
              Simple Process
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              How <span className="text-[#c9a84c]">Agrilt</span> Works
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              From listing to delivery, our streamlined process ensures a
              seamless experience for both producers and buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {[
              {
                step: "01",
                title: "List Your Produce",
                description:
                  "Create detailed listings with quality specs, quantity, pricing, and delivery timelines. Our AI assists with optimal pricing.",
              },
              {
                step: "02",
                title: "Connect with Buyers",
                description:
                  "Our matching algorithm connects you with verified buyers actively seeking your produce category and quality grade.",
              },
              {
                step: "03",
                title: "Settle via Smart Contracts",
                description:
                  "Agree on terms and lock funds into an escrow smart contract. Payments are automated, transparent, and irreversible.",
              },
              {
                step: "04",
                title: "Track & Deliver",
                description:
                  "Real-time logistics tracking from warehouse to destination. Funds release automatically upon confirmed delivery.",
              },
            ].map((item, index) => (
              <div key={index} className="relative text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#c9a84c]/10 border border-[#c9a84c]/20 mb-6">
                  <span className="text-[#c9a84c] font-bold text-lg">
                    {item.step}
                  </span>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-[#c9a84c]/40 to-transparent" />
                )}
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a84c] text-sm tracking-[0.3em] uppercase font-semibold mb-4">
                Our Mission
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
                Revolutionizing Agriculture
                <span className="text-[#c9a84c]"> Through Decentralization</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-6">
                Agrilt Systems was founded with a singular vision: to dismantle
                the inefficiencies plaguing global agricultural trade. By
                leveraging blockchain technology and decentralized protocols, we
                create a marketplace where every farmer has equal access to
                global demand.
              </p>
              <p className="text-white/50 text-lg leading-relaxed mb-8">
                Our platform eliminates the layers of middlemen that erode
                farmer profits, replaces opaque pricing with transparent market
                data, and substitutes unreliable payment systems with
                trustless smart contract settlements.
              </p>
              <div className="flex gap-12">
                <div>
                  <p className="text-3xl font-bold text-[#c9a84c]">50K+</p>
                  <p className="text-white/40 text-sm mt-1">Active Farmers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#c9a84c]">120+</p>
                  <p className="text-white/40 text-sm mt-1">Countries Reached</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#c9a84c]">$2B+</p>
                  <p className="text-white/40 text-sm mt-1">Trade Volume</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="gradient-border rounded-2xl overflow-hidden bg-white/[0.02] p-10">
                <div className="space-y-6">
                  {[
                    {
                      label: "Transparency",
                      value: "Every transaction recorded on-chain",
                    },
                    {
                      label: "Efficiency",
                      value: "90% reduction in settlement time",
                    },
                    {
                      label: "Fairness",
                      value: "Direct price discovery, no hidden fees",
                    },
                    {
                      label: "Security",
                      value: "Military-grade encryption & smart contracts",
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02]"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#c9a84c] mt-2 shrink-0" />
                      <div>
                        <p className="font-semibold text-white/90">
                          {item.label}
                        </p>
                        <p className="text-white/40 text-sm">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to Transform
            <br />
            <span className="text-[#c9a84c]">Your Agricultural Trade?</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto mb-10">
            Join thousands of farmers and buyers already using Agrilt Systems
            to trade smarter, faster, and more transparently.
          </p>
          <a
            href="#hero"
            className="inline-block px-10 py-4 bg-[#c9a84c] text-[#0a0a0a] font-semibold rounded-full text-lg hover:bg-[#dfc373] transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.3)]"
          >
            Get Started Today
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-[#c9a84c]">Agrilt</span>
                <span className="text-white/60 font-light"> Systems</span>
              </span>
              <p className="text-white/30 mt-4 max-w-md leading-relaxed">
                A decentralized agricultural marketplace by BRILT Industries
                Inc. Empowering farmers, connecting markets, and
                revolutionizing global agricultural trade through blockchain
                technology.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                Platform
              </h4>
              <ul className="space-y-3 text-white/30 text-sm">
                <li>
                  <a href="#features" className="hover:text-[#c9a84c] transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#c9a84c] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#c9a84c] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#c9a84c] transition-colors">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-3 text-white/30 text-sm">
                <li>
                  <a href="#" className="hover:text-[#c9a84c] transition-colors">
                    BRILT Industries Inc.
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#c9a84c] transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#c9a84c] transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#c9a84c] transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-sm">
              &copy; {new Date().getFullYear()} Agrilt Systems. A product of
              BRILT Industries Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/20 hover:text-[#c9a84c] transition-colors text-sm">
                Twitter
              </a>
              <a href="#" className="text-white/20 hover:text-[#c9a84c] transition-colors text-sm">
                LinkedIn
              </a>
              <a href="#" className="text-white/20 hover:text-[#c9a84c] transition-colors text-sm">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

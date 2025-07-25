import React from 'react';

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center px-6 lg:px-12 py-20" style={{ backgroundColor: '#0A192F' }}>
      <div className="w-full max-w-7xl mx-auto">
        <div className="ml-0 md:ml-16 lg:ml-24 xl:ml-32">
          
          {/* Section Title */}
          <div className="flex items-center mb-16">
            <span className="text-teal-400 font-mono text-xl md:text-2xl mr-4">01.</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
              About Me
            </h2>
            <div className="flex-1 h-px bg-gray-700 ml-6 max-w-xs"></div>
          </div>

          {/* Content Grid */}
          <div className="w-full">
            
            {/* Text Content */}
            {/* <div className="space-y-6 max-w-4xl">
              <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
                Howdy! I'm Ayush Gupta, fondly known as GuptaJi.
              </p>
              
              <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
                I do art & crafts. My art flows <span className="text-teal-400">through my camera lens</span>, while 
                my craft shines in building performant & delightful cross-platform mobile app experiences with frontend engineering.
              </p>
              
              <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
                I lead a high-caliber remote mobile team at <span className="text-teal-400">Leap Wallet</span>, an 
                early stage web3 startup. As one of the top-rated wallets in 
                the Cosmos ecosystem, we're pioneering the future of true 
                interchain support, enabling users to seamlessly navigate 
                across multiple blockchains with ease.
              </p>
              
              
            </div> */}

            <div className="space-y-6 max-w-4xl">
  <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
    Hey there, I'm <span className="text-teal-400">Ayush Pandey</span> — a developer who believes in creating things that feel smooth, thoughtful, and human.
  </p>

  <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
    I build <span className="text-teal-400">full-stack applications</span> that live on the internet and respond in real time. I enjoy turning complex ideas into <span className="text-teal-400">clear, functional</span> user experiences — from writing APIs to styling interfaces.
  </p>

  <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
    I love diving deep into how things work — whether it's fine-tuning a UI interaction or optimizing a database query. That moment when everything clicks? That's what I build for.
  </p>

  <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
    I care about writing <span className="text-teal-400">clean code</span>, designing for performance, and always asking <span className="text-teal-400">“how can this be better?”</span> I treat each project as an opportunity to learn, improve, and build something meaningful.
  </p>

  <p className="text-gray-300 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Calibre, "San Francisco", "SF Pro Text", -apple-system, system-ui, BlinkMacSystemFont, Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif' }}>
    When I’m not building, I’m usually exploring new tech trends, refining my skills, or helping others grow. And if I’m completely off the clock, you’ll probably find me <span className="text-teal-400">playing GTA</span> or <span className="text-teal-400">lost in music</span> with my headphones on.
  </p>
</div>

          </div>
        </div>
      </div>
    </section>
  );
}
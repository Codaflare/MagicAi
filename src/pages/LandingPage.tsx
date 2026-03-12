import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Wand2, Zap, Shield, Book, ArrowRight, Code, Cpu, Sparkles } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-8 rounded-3xl group transition-all"
  >
    <div className="w-12 h-12 bg-brand-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-500/20 transition-colors">
      <Icon className="w-6 h-6 text-brand-400" />
    </div>
    <h3 className="text-xl font-bold mb-3 font-display">{title}</h3>
    <p className="text-zinc-400 leading-relaxed">{description}</p>
  </motion.div>
);

export const LandingPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-500/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span className="text-sm font-medium text-zinc-300">New: Gemini 2.0 Powered Generation</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6">
              Generate ITsMagic Code <br />
              <span className="text-gradient">With Pure Intelligence</span>
            </h1>
            
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              MagicAI is the official code agent for the ITsMagic Game Engine. 
              Build complex game mechanics, physics systems, and AI in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/playground"
                className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-500/20"
              >
                Start Generating <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/docs"
                className="w-full sm:w-auto glass glass-hover px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
              >
                View Documentation
              </Link>
            </div>
          </motion.div>

          {/* Preview Image / Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="glass rounded-3xl p-4 overflow-hidden shadow-2xl">
              <div className="bg-zinc-900 rounded-2xl aspect-video flex items-center justify-center border border-white/5">
                <div className="text-left w-full h-full p-8 font-mono text-sm overflow-hidden">
                  <div className="flex items-center gap-2 mb-4 text-zinc-500">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    <span className="ml-2">PlayerController.java</span>
                  </div>
                  <pre className="text-brand-300">
                    {`// ITsMagic Component
public void start() {
    physics = getComponent(Physics.class);
}

public void repeat() {
    float x = Input.getAxis("Horizontal");
    float z = Input.getAxis("Vertical");
    
    Vector3 move = new Vector3(x, 0, z);
    physics.setVelocity(move.multiply(speed));
    
    if (Input.isKeyDown(Keys.SPACE) && isGrounded()) {
        physics.addForce(Vector3.UP.multiply(jumpForce));
    }
}`}
                  </pre>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-500/20 blur-3xl rounded-full" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-violet-500/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Engine-Aware Intelligence</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Our AI is trained specifically on ITsMagic documentation and rules, 
              ensuring every line of code is ready to run.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Zap}
              title="Instant Generation"
              description="From idea to working component in seconds. No more boilerplate, just pure logic."
            />
            <FeatureCard 
              icon={Shield}
              title="ITsMagic Native"
              description="Automatically follows engine rules: no imports, implicit class declarations, and repeat() logic."
            />
            <FeatureCard 
              icon={Book}
              title="Docs-Aware"
              description="Uses official classes and methods from the latest ITsMagic documentation."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold mb-8">How it works</h2>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Describe your mechanic', desc: 'Enter your game idea in plain English. "Create a health system with damage effects".' },
                  { step: '02', title: 'AI Analyzes Documentation', desc: 'MagicAI scans the ITsMagic docs to find the right classes like Health, ParticleSystem, etc.' },
                  { step: '03', title: 'Get Ready-to-use Code', desc: 'Copy the generated component code directly into your ITsMagic project.' }
                ].map((item) => (
                  <div key={item.step} className="flex gap-6">
                    <span className="text-4xl font-display font-bold text-brand-500/20">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-zinc-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass aspect-square rounded-3xl flex items-center justify-center p-12">
                <div className="w-full space-y-4">
                  <div className="h-12 glass rounded-2xl flex items-center px-4 text-zinc-500 text-sm">
                    "Create a third person camera system..."
                  </div>
                  <div className="h-64 glass rounded-2xl bg-zinc-900/50 p-4 font-mono text-xs text-brand-400 overflow-hidden">
                    <div className="animate-pulse space-y-2">
                      <div className="h-2 w-3/4 bg-brand-500/20 rounded" />
                      <div className="h-2 w-1/2 bg-brand-500/20 rounded" />
                      <div className="h-2 w-5/6 bg-brand-500/20 rounded" />
                      <div className="h-2 w-2/3 bg-brand-500/20 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

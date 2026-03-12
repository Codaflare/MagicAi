import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Star, Users } from 'lucide-react';

const PricingCard = ({ 
  tier, 
  price, 
  description, 
  features, 
  icon: Icon, 
  popular = false 
}: { 
  tier: string, 
  price: string, 
  description: string, 
  features: string[], 
  icon: any,
  popular?: boolean
}) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className={`glass p-8 rounded-3xl relative flex flex-col ${popular ? 'border-brand-500/50 ring-1 ring-brand-500/50' : ''}`}
  >
    {popular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
        Most Popular
      </div>
    )}
    
    <div className="mb-8">
      <div className="w-12 h-12 bg-brand-500/10 rounded-2xl flex items-center justify-center mb-6">
        <Icon className="w-6 h-6 text-brand-400" />
      </div>
      <h3 className="text-2xl font-bold font-display mb-2">{tier}</h3>
      <p className="text-zinc-400 text-sm mb-6">{description}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-bold font-display">{price}</span>
        {price !== 'Free' && <span className="text-zinc-500 text-sm">/month</span>}
      </div>
    </div>

    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f) => (
        <li key={f} className="flex items-center gap-3 text-sm text-zinc-300">
          <Check className="w-4 h-4 text-brand-400 flex-shrink-0" />
          {f}
        </li>
      ))}
    </ul>

    <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
      popular 
        ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/20' 
        : 'glass glass-hover text-white'
    }`}>
      Get Started
    </button>
  </motion.div>
);

export const PricingPage = () => {
  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Simple SaaS Pricing</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Choose the plan that fits your development workflow. 
            Scale your game production with AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <PricingCard 
            tier="Free"
            price="Free"
            description="Perfect for hobbyists and learning."
            icon={Zap}
            features={[
              "10 generations per day",
              "Basic AI reasoning",
              "Standard response time",
              "Community support"
            ]}
          />
          <PricingCard 
            tier="Pro"
            price="$19"
            description="For serious game developers."
            icon={Star}
            popular={true}
            features={[
              "Unlimited generations",
              "Advanced AI reasoning",
              "Instant response time",
              "Priority support",
              "Early access to new features"
            ]}
          />
          <PricingCard 
            tier="Team"
            price="$49"
            description="For studios and small teams."
            icon={Users}
            features={[
              "Everything in Pro",
              "Team collaboration",
              "Shared prompt library",
              "API access",
              "Custom system prompts"
            ]}
          />
        </div>
      </div>
    </div>
  );
};

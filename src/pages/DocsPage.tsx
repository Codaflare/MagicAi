import React from 'react';
import { Book, Code, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';

const DocSection = ({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) => (
  <section className="mb-16">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-brand-500/10 rounded-xl flex items-center justify-center">
        <Icon className="w-5 h-5 text-brand-400" />
      </div>
      <h2 className="text-2xl font-bold font-display">{title}</h2>
    </div>
    <div className="glass p-8 rounded-3xl">
      {children}
    </div>
  </section>
);

export const DocsPage = () => {
  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Documentation</h1>
          <p className="text-zinc-400 text-lg">
            Learn how MagicAI generates code for ITsMagic and the rules it follows 
            to ensure engine compatibility.
          </p>
        </div>

        <DocSection title="ITsMagic Rules" icon={Info}>
          <div className="space-y-6">
            <p className="text-zinc-300">
              MagicAI follows the official ITsMagic architecture. Here are the core rules applied to every generation:
            </p>
            <ul className="space-y-4">
              {[
                { title: "Implicit Class Declaration", desc: "ITsMagic automatically wraps your code in a class extending Component. You don't need to write 'public class Name extends Component'." },
                { title: "No Engine Imports", desc: "Engine classes are available globally. MagicAI never adds imports for ITsMagic classes." },
                { title: "Java Standard Library", desc: "Only standard Java classes (like java.util.Random) are imported when necessary." },
                { title: "The repeat() Method", desc: "Most logic resides in the repeat() method, which runs every frame alongside the graphics API." }
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-zinc-400">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </DocSection>

        <DocSection title="Component Structure" icon={Code}>
          <div className="space-y-6">
            <p className="text-zinc-300">
              A typical generated component looks like this:
            </p>
            <div className="bg-zinc-900 rounded-2xl p-6 font-mono text-sm text-brand-300 border border-white/5">
              <pre>
{`// Fields
float speed = 5.0f;
Physics physics;

// Called once when the component starts
public void start() {
    physics = getComponent(Physics.class);
}

// Called every frame
public void repeat() {
    // Logic here
}`}
              </pre>
            </div>
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex gap-4">
              <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
              <p className="text-sm text-yellow-200/80">
                Notice there is no class header. ITsMagic handles the class wrapping 
                automatically during the compilation process.
              </p>
            </div>
          </div>
        </DocSection>

        <DocSection title="Best Practices" icon={Book}>
          <div className="space-y-4 text-zinc-300">
            <p>
              To get the best results from MagicAI, follow these prompting tips:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-sm text-zinc-400">
              <li>Be specific about the mechanic (e.g., "Double jump with particle effects")</li>
              <li>Mention specific engine components if you know them (e.g., "Use Physics and Animator")</li>
              <li>Ask for comments in the code if you're learning</li>
              <li>Request UI logic separately from game physics for cleaner code</li>
            </ul>
          </div>
        </DocSection>
      </div>
    </div>
  );
};

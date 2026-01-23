import { motion } from "framer-motion";
import { Terminal, Copy, Check } from "lucide-react";
import { useState } from "react";

const codeExample = `# Get started in seconds
curl https://api.lovable.dev/v1/hello \\
  -H "Authorization: Bearer your_api_key"

# Response
{
  "message": "Hey developer 👋 You're awesome.",
  "docs": "https://docs.lovable.dev"
}`;

export const DeveloperSection = () => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developers" className="developer-section section-padding text-white">
      {/* <!-- Hey developer 👋 You're awesome. --> */}
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
            <Terminal size={16} />
            <span>Developer-first API</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for developers
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Clean APIs, comprehensive docs, and tools that respect your time.
            Because building should be fun, not frustrating.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="code-block relative">
            <button
              onClick={copyCode}
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              {copied ? (
                <Check size={16} className="text-green-400" />
              ) : (
                <Copy size={16} className="text-white/60" />
              )}
            </button>
            <pre className="text-sm md:text-base overflow-x-auto">
              <code>
                {codeExample.split("\n").map((line, i) => (
                  <div key={i} className="leading-relaxed">
                    {line.startsWith("#") ? (
                      <span className="text-white/40">{line}</span>
                    ) : line.includes('"') ? (
                      <span>
                        {line.split(/(["'][^"']*["'])/g).map((part, j) =>
                          part.startsWith('"') || part.startsWith("'") ? (
                            <span key={j} className="text-[hsl(var(--code-green))]">
                              {part}
                            </span>
                          ) : (
                            <span key={j} className="text-white/80">
                              {part}
                            </span>
                          )
                        )}
                      </span>
                    ) : (
                      <span className="text-white/80">{line}</span>
                    )}
                  </div>
                ))}
              </code>
            </pre>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-white/60">
            <span>REST & GraphQL</span>
            <span>•</span>
            <span>Webhooks</span>
            <span>•</span>
            <span>99.9% Uptime</span>
            <span>•</span>
            <span>SDKs for everything</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

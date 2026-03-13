import { Briefcase } from 'lucide-react';
import { siteConfig } from '../config/site';

export function ServicesAvailability() {
  return (
    <section id="availability" className="px-6 py-20 bg-gray-900/40">
      <div className="mx-auto max-w-6xl rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-8">
        <div className="mb-6 flex items-center gap-3">
          <Briefcase className="text-cyan-300" />
          <h2 className="text-3xl font-bold text-white">Services and Availability</h2>
        </div>
        <p className="mb-6 max-w-2xl text-gray-300">
          I am currently open to product-focused engineering work across startups, teams, and independent clients.
        </p>

        <div className="mb-8 flex flex-wrap gap-3">
          {siteConfig.availability.map((item) => (
            <span key={item} className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-sm text-white">
              Open to {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-3 font-semibold text-white"
          >
            Start a Conversation
          </a>
          <a
            href={`mailto:${siteConfig.email}?subject=Opportunity%20for%20${encodeURIComponent(siteConfig.name)}`}
            className="rounded-lg border border-white/25 bg-white/5 px-6 py-3 font-semibold text-white"
          >
            Email Directly
          </a>
        </div>
      </div>
    </section>
  );
}

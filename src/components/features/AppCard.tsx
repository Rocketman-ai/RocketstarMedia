import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, Globe, Sparkles } from "lucide-react";
import type { App } from "@/constants/apps";

interface AppCardProps {
  app: App;
}

export default function AppCard({ app }: AppCardProps) {
  const Icon = app.icon ?? Sparkles;

  return (
    <Link
      to={`/app/${app.slug}`}
      className="group relative overflow-hidden rounded-lg border border-neon-blue/20 bg-card hover:bg-card/80 transition-all duration-300 hover:border-neon-cyan/50 hover:shadow-lg hover:shadow-neon-blue/20"
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content */}
      <div className="relative p-6">
        {/* Logo & Type Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            {app.logo ? (
              <img
                src={app.logo}
                alt={`${app.name} logo`}
                className="h-16 w-16 rounded-lg object-cover border-2 border-neon-blue/30 group-hover:border-neon-cyan/50 transition-colors"
              />
            ) : (
              <div
                className="h-16 w-16 rounded-lg flex items-center justify-center border-2 border-neon-blue/30 group-hover:border-neon-cyan/50 transition-colors"
                style={{
                  background: `linear-gradient(135deg, ${app.color}30, ${app.color}10)`,
                }}
              >
                <Icon className="h-8 w-8" style={{ color: app.color }} />
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-gradient-to-br from-neon-blue to-neon-cyan flex items-center justify-center">
              {app.type === "mobile" ? (
                <Smartphone className="h-3 w-3 text-black" />
              ) : (
                <Globe className="h-3 w-3 text-black" />
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span className="text-xs px-2 py-1 rounded-full border border-neon-blue/30 text-neon-cyan uppercase tracking-wide">
              {app.type}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full border border-muted-foreground/30 text-muted-foreground uppercase tracking-wide whitespace-nowrap">
              {app.status}
            </span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
          {app.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {app.tagline}
        </p>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {app.description}
        </p>

        {/* CTA */}
        <div className="flex items-center text-neon-blue group-hover:text-neon-cyan transition-colors">
          <span className="text-sm font-medium">Learn More</span>
          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Accent Line */}
      <div
        className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: app.color }}
      />
    </Link>
  );
}

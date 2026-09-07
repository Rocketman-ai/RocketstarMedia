import { Globe, Code, Zap } from "lucide-react";
import AppCard from "@/components/features/AppCard";
import { getWebApps } from "@/constants/apps";

export default function WebApps() {
  const webApps = getWebApps();

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 mb-6">
            <Globe className="h-4 w-4 text-neon-cyan" />
            <span className="text-sm font-medium text-neon-cyan">
              Web Applications
            </span>
          </div>

          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-neon-cyan to-neon-blue bg-clip-text text-transparent">
            Web Apps
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Web-based tools in development across music production, wellness,
            and cognitive performance. Access from anywhere, on any device.
          </p>
        </div>

        {/* Features Banner */}
        <div className="mb-16 p-8 rounded-lg border border-neon-blue/20 bg-gradient-to-br from-card to-card/50 grid-bg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Code className="h-8 w-8 text-neon-cyan mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Modern Technology</h3>
              <p className="text-sm text-muted-foreground">
                Built with cutting-edge web frameworks
              </p>
            </div>
            <div>
              <Zap className="h-8 w-8 text-neon-blue mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">
                Optimized for speed and performance
              </p>
            </div>
            <div>
              <Globe className="h-8 w-8 text-neon-pink mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Cloud-Based</h3>
              <p className="text-sm text-muted-foreground">
                Access from anywhere, anytime
              </p>
            </div>
          </div>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {webApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center p-12 rounded-lg border border-neon-blue/30 bg-gradient-to-br from-neon-blue/5 to-neon-cyan/5">
          <h2 className="text-3xl font-bold mb-4">
            Interested in Our Web Applications?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Reach out and we'll let you know as soon as these launch.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
          >
            Request Early Access
          </a>
        </div>
      </div>
    </div>
  );
}

import { Smartphone, Download } from "lucide-react";
import AppCard from "@/components/features/AppCard";
import { getMobileApps } from "@/constants/apps";

export default function MobileApps() {
  const mobileApps = getMobileApps();

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 mb-6">
            <Smartphone className="h-4 w-4 text-neon-cyan" />
            <span className="text-sm font-medium text-neon-cyan">
              Mobile Applications
            </span>
          </div>

          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-neon-cyan to-neon-blue bg-clip-text text-transparent">
            Mobile Apps
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience our cutting-edge mobile applications available on iOS and
            Android. Each app is designed with precision to deliver exceptional
            performance and user experience.
          </p>
        </div>

        {/* Features Banner */}
        <div className="mb-16 p-8 rounded-lg border border-neon-blue/20 bg-gradient-to-br from-card to-card/50 grid-bg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Download className="h-8 w-8 text-neon-cyan mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Easy Download</h3>
              <p className="text-sm text-muted-foreground">
                Available on App Store and Google Play
              </p>
            </div>
            <div>
              <Smartphone className="h-8 w-8 text-neon-blue mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Cross-Platform</h3>
              <p className="text-sm text-muted-foreground">
                Seamless experience on iOS and Android
              </p>
            </div>
            <div>
              <svg
                className="h-8 w-8 text-neon-pink mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <h3 className="font-semibold mb-2">High Performance</h3>
              <p className="text-sm text-muted-foreground">
                Optimized for speed and reliability
              </p>
            </div>
          </div>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {mobileApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center p-12 rounded-lg border border-neon-blue/30 bg-gradient-to-br from-neon-blue/5 to-neon-cyan/5">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Mobile Experience?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get notified the moment an app launches, or reach out with questions
            in the meantime.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </div>
  );
}

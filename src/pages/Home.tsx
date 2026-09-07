import { Sparkles, Zap, Shield, Rocket } from "lucide-react";
import AppCard from "@/components/features/AppCard";
import { APPS } from "@/constants/apps";
import heroImage from "@/assets/hero-futuristic.jpg";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Futuristic technology background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 grid-bg opacity-30" />

        {/* Content */}
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 mb-6">
              <Sparkles className="h-4 w-4 text-neon-cyan" />
              <span className="text-sm font-medium text-neon-cyan">
                Next-Generation App Development
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-neon-cyan to-neon-blue bg-clip-text text-transparent leading-tight">
              Welcome to RocketStar Media
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Home to apps in development for{" "}
              <span className="text-neon-cyan font-semibold">brain health</span>,{" "}
              <span className="text-neon-blue font-semibold">mindfulness</span>, and{" "}
              <span className="text-neon-pink font-semibold">better sleep</span>
              .
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a
                href="#featured-apps"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
              >
                Explore Our Apps
                <Rocket className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-neon-blue/50 text-neon-cyan font-semibold rounded-lg hover:bg-neon-blue/10 hover:border-neon-cyan transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-neon-cyan mb-2">
                  15
                </div>
                <div className="text-sm text-muted-foreground">
                  Apps In Development
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-neon-blue mb-2">
                  10+
                </div>
                <div className="text-sm text-muted-foreground">Web Projects Underway</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-neon-pink mb-2">
                  100%
                </div>
                <div className="text-sm text-muted-foreground">
                  Independently Built
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6 rounded-lg border border-neon-blue/20 bg-card/50 hover:border-neon-cyan/50 transition-colors group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-blue/10 mb-4 group-hover:bg-neon-blue/20 transition-colors">
                <Zap className="h-8 w-8 text-neon-blue" />
              </div>
              <h3 className="text-xl font-bold mb-2">Cutting-Edge Tech</h3>
              <p className="text-muted-foreground text-sm">
                Powered by AI and next-generation algorithms for superior
                performance
              </p>
            </div>

            <div className="text-center p-6 rounded-lg border border-neon-blue/20 bg-card/50 hover:border-neon-cyan/50 transition-colors group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4 group-hover:bg-neon-cyan/20 transition-colors">
                <Shield className="h-8 w-8 text-neon-cyan" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
              <p className="text-muted-foreground text-sm">
                Your data is protected with enterprise-grade security and
                encryption
              </p>
            </div>

            <div className="text-center p-6 rounded-lg border border-neon-blue/20 bg-card/50 hover:border-neon-cyan/50 transition-colors group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-pink/10 mb-4 group-hover:bg-neon-pink/20 transition-colors">
                <Sparkles className="h-8 w-8 text-neon-pink" />
              </div>
              <h3 className="text-xl font-bold mb-2">User-Centric Design</h3>
              <p className="text-muted-foreground text-sm">
                Intuitive interfaces designed for seamless user experiences
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Apps */}
      <section id="featured-apps" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-neon-blue to-neon-cyan bg-clip-text text-transparent">
              Our Featured Apps
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our ecosystem of innovative applications designed to
              enhance your life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {APPS.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

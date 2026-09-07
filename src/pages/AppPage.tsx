import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Smartphone, Zap, Sparkles, Bell } from "lucide-react";
import { getAppBySlug } from "@/constants/apps";
import DownloadBadges from "@/components/features/DownloadBadges";

export default function AppPage() {
  const { appSlug } = useParams<{ appSlug: string }>();
  const app = appSlug ? getAppBySlug(appSlug) : undefined;

  if (!app) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">App Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The app you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center text-neon-cyan hover:text-neon-blue transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const Icon = app.icon ?? Sparkles;
  const hasDownloadLinks = Boolean(app.iosLink || app.androidLink);

  const ComingSoonNotice = (
    <div className="inline-flex items-center gap-3 px-6 py-4 rounded-lg border border-neon-blue/30 bg-neon-blue/5 text-muted-foreground">
      <Bell className="h-5 w-5 text-neon-cyan flex-shrink-0" />
      <span>
        {app.name} is <span className="text-neon-cyan font-semibold">{app.status.toLowerCase()}</span> — not yet available.{" "}
        <Link to="/contact" className="text-neon-cyan hover:text-neon-blue underline underline-offset-2">
          Get in touch
        </Link>{" "}
        to hear when it launches.
      </span>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-background py-20">
        <div className="absolute inset-0 grid-bg opacity-20" />

        <div className="relative container mx-auto px-4">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center text-muted-foreground hover:text-neon-cyan transition-colors mb-8"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Apps
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: App Info */}
            <div>
              <div className="flex items-center space-x-4 mb-6">
                {app.logo ? (
                  <img
                    src={app.logo}
                    alt={`${app.name} logo`}
                    className="h-20 w-20 rounded-2xl object-cover border-2 border-neon-blue/30"
                  />
                ) : (
                  <div
                    className="h-20 w-20 rounded-2xl flex items-center justify-center border-2 border-neon-blue/30"
                    style={{
                      background: `linear-gradient(135deg, ${app.color}30, ${app.color}10)`,
                    }}
                  >
                    <Icon className="h-10 w-10" style={{ color: app.color }} />
                  </div>
                )}
                <div>
                  <span className="text-sm text-neon-cyan uppercase tracking-wide">
                    {app.type} App &middot; {app.status}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-neon-cyan bg-clip-text text-transparent">
                    {app.name}
                  </h1>
                </div>
              </div>

              <p className="text-2xl text-neon-blue font-semibold mb-4">
                {app.tagline}
              </p>

              <p className="text-lg text-muted-foreground mb-8">
                {app.description}
              </p>

              {/* Download / Launch / Coming Soon */}
              {app.type === "mobile" &&
                (hasDownloadLinks ? (
                  <DownloadBadges
                    iosLink={app.iosLink}
                    androidLink={app.androidLink}
                  />
                ) : (
                  ComingSoonNotice
                ))}

              {app.type === "web" &&
                (app.webLink ? (
                  <a
                    href={app.webLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
                  >
                    Launch Web App
                    <Zap className="ml-2 h-5 w-5" />
                  </a>
                ) : (
                  ComingSoonNotice
                ))}
            </div>

            {/* Right: App Image/Screenshot Placeholder */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-neon-blue/30 bg-gradient-to-br from-card to-background p-8">
                <div className="aspect-[9/16] max-w-[300px] mx-auto bg-gradient-to-br from-neon-blue/10 to-neon-cyan/10 rounded-2xl flex items-center justify-center border border-neon-blue/30">
                  <Smartphone
                    className="h-24 w-24 text-neon-cyan/50"
                    strokeWidth={1}
                  />
                </div>
              </div>
              {/* Glow Effect */}
              <div
                className="absolute -inset-4 blur-3xl opacity-30"
                style={{
                  background: `radial-gradient(circle, ${app.color}40, transparent 70%)`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Key Features
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {app.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start p-6 rounded-lg border border-neon-blue/20 bg-card hover:border-neon-cyan/50 hover:shadow-lg hover:shadow-neon-blue/10 transition-all duration-300"
                >
                  <CheckCircle2
                    className="h-6 w-6 flex-shrink-0 mr-3 mt-0.5"
                    style={{ color: app.color }}
                  />
                  <div>
                    <p className="font-medium">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-card/50 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center p-12 rounded-lg border border-neon-blue/30 bg-gradient-to-br from-neon-blue/5 to-neon-cyan/5">
            <h2 className="text-3xl font-bold mb-4">
              Want Early Access?
            </h2>
            <p className="text-muted-foreground mb-8">
              {app.name} is still in development. Reach out and we'll let you
              know the moment it's ready.
            </p>

            {app.type === "mobile" && hasDownloadLinks && (
              <DownloadBadges
                iosLink={app.iosLink}
                androidLink={app.androidLink}
              />
            )}

            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

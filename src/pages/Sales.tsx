import { TrendingUp, Users, Target, BarChart3, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sales() {
  const services = [
    {
      icon: TrendingUp,
      title: "App Marketing Strategy",
      description:
        "Comprehensive marketing strategies to boost your app's visibility and user acquisition.",
      features: [
        "Market research & analysis",
        "Competitor benchmarking",
        "User acquisition planning",
        "ROI optimization",
      ],
      color: "#00d4ff",
    },
    {
      icon: Users,
      title: "User Growth Services",
      description:
        "Proven tactics to grow your user base and increase engagement rates.",
      features: [
        "Social media campaigns",
        "Influencer partnerships",
        "Community building",
        "Retention strategies",
      ],
      color: "#b65cff",
    },
    {
      icon: Target,
      title: "App Store Optimization",
      description:
        "Optimize your app store presence for maximum downloads and conversions.",
      features: [
        "Keyword optimization",
        "Visual asset design",
        "A/B testing",
        "Review management",
      ],
      color: "#00ffff",
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description:
        "Data-driven insights to improve your app's performance and user experience.",
      features: [
        "User behavior analysis",
        "Conversion tracking",
        "Custom dashboards",
        "Performance reports",
      ],
      color: "#ff006e",
    },
  ];

  const packages = [
    {
      name: "Starter",
      price: "$2,499",
      period: "per month",
      features: [
        "Basic marketing strategy",
        "Social media management",
        "Monthly performance reports",
        "Email support",
      ],
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$4,999",
      period: "per month",
      features: [
        "Comprehensive marketing strategy",
        "Full ASO optimization",
        "User acquisition campaigns",
        "Weekly performance reports",
        "Priority support",
        "Dedicated account manager",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      features: [
        "Custom marketing solutions",
        "Multi-channel campaigns",
        "Advanced analytics",
        "24/7 premium support",
        "Dedicated team",
        "Custom integrations",
      ],
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 mb-6">
            <TrendingUp className="h-4 w-4 text-neon-cyan" />
            <span className="text-sm font-medium text-neon-cyan">
              Sales & Marketing Services
            </span>
          </div>

          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-neon-cyan to-neon-blue bg-clip-text text-transparent">
            Grow Your App Business
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Partner with RocketStar Media to accelerate your app's growth.
            Our expert team delivers comprehensive marketing and sales solutions
            tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 rounded-lg border border-neon-blue/20 bg-card hover:border-neon-cyan/50 hover:shadow-lg hover:shadow-neon-blue/20 transition-all duration-300 group"
              >
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-4"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)`,
                    border: `1px solid ${service.color}30`,
                  }}
                >
                  <service.icon
                    className="h-7 w-7"
                    style={{ color: service.color }}
                  />
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-neon-cyan transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start text-sm"
                    >
                      <CheckCircle2
                        className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5"
                        style={{ color: service.color }}
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Packages */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-4">
            Pricing Packages
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Choose the package that best fits your needs. All plans include our
            core services with varying levels of support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`p-8 rounded-lg border transition-all duration-300 ${
                  pkg.highlighted
                    ? "border-neon-cyan bg-gradient-to-br from-neon-cyan/5 to-neon-blue/5 shadow-lg shadow-neon-cyan/20 scale-105"
                    : "border-neon-blue/20 bg-card hover:border-neon-cyan/50"
                }`}
              >
                {pkg.highlighted && (
                  <div className="mb-4">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold uppercase tracking-wide">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-neon-cyan">
                    {pkg.price}
                  </span>
                  <span className="text-muted-foreground ml-2">
                    {pkg.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm">
                      <CheckCircle2 className="h-5 w-5 text-neon-cyan mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    pkg.highlighted
                      ? "bg-gradient-to-r from-neon-blue to-neon-cyan text-black hover:shadow-lg hover:shadow-neon-cyan/50"
                      : "border border-neon-blue/30 text-neon-cyan hover:bg-neon-blue/10 hover:border-neon-cyan"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center p-12 rounded-lg border border-neon-blue/30 bg-gradient-to-br from-neon-blue/5 to-neon-cyan/5">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let's discuss how our sales and marketing services can help you
            achieve your business goals. Contact us for a free consultation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
          >
            Schedule Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

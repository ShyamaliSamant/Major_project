import { Zap, Shield, RefreshCw, Maximize2 } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized loading with lazy loading and caching for instant dashboard access.",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Updates",
    description: "Dashboards auto-refresh at configurable intervals to show the latest data.",
  },
  {
    icon: Maximize2,
    title: "Fullscreen Mode",
    description: "View any dashboard in immersive fullscreen for presentations and focus.",
  },
  {
    icon: Shield,
    title: "Secure Embedding",
    description: "Power BI dashboards embedded securely with proper token management.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="container px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for <span className="gradient-text">Performance</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A modern dashboard platform designed for speed, reliability, and ease of use.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card-hover p-6 text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

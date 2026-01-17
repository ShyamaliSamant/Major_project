import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" style={{ backgroundSize: '60px 60px' }} />
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border/50 mb-8 animate-fade-in">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Real-time analytics at your fingertips</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            All Your Dashboards.
            <br />
            <span className="gradient-text">One Platform.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
            Access real-time Power BI dashboards from a unified hub. 
            No login required. Beautiful, fast, and always up-to-date.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Button variant="hero" size="xl" asChild>
              <Link to="/dashboards">
                Explore Dashboards
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/categories">View Categories</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in" style={{ animationDelay: '400ms' }}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">14+</div>
              <div className="text-sm text-muted-foreground">Dashboards</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">5</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">60K+</div>
              <div className="text-sm text-muted-foreground">Views</div>
            </div>
          </div>
        </div>

        {/* Floating Cards Animation */}
        <div className="hidden lg:block absolute -bottom-20 left-10 w-64 glass-card p-4 animate-float" style={{ animationDelay: '0s' }}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-sm font-medium">Finance Dashboard</div>
              <div className="text-xs text-muted-foreground">Updated 2m ago</div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute -bottom-10 right-10 w-64 glass-card p-4 animate-float" style={{ animationDelay: '1s' }}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20">
              <Globe className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-medium">Sales Pipeline</div>
              <div className="text-xs text-emerald-400">● Live</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

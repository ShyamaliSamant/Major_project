import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, RefreshCw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PowerBIEmbedProps {
  embedUrl: string;
  title: string;
  refreshInterval?: number;
}

export function PowerBIEmbed({ embedUrl, title, refreshInterval = 15 }: PowerBIEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Handle fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Auto-refresh simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, refreshInterval * 60 * 1000);
    return () => clearInterval(interval);
  }, [refreshInterval]);

  const handleRefresh = () => {
    setIsLoading(true);
    setLastRefresh(new Date());
    // Simulate refresh delay
    setTimeout(() => setIsLoading(false), 1000);
  };

  // For demo: Show placeholder since we don't have real Power BI embed
  const isDemoMode = embedUrl.includes("sample");

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative bg-card rounded-xl border border-border overflow-hidden transition-all duration-300",
        isFullscreen ? "fixed inset-0 z-50 rounded-none" : "aspect-video"
      )}
    >
      {/* Toolbar */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-3 bg-gradient-to-b from-background/90 to-transparent">
        <div className="flex items-center gap-3">
          <h2 className="font-medium text-sm truncate max-w-[200px] md:max-w-none">
            {title}
          </h2>
          <span className="text-xs text-muted-foreground hidden sm:block">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            className="h-8 w-8"
            disabled={isLoading}
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            className="h-8 w-8"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Content */}
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
          <div className="text-center p-6">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <p className="text-muted-foreground">{error}</p>
            <Button variant="outline" onClick={handleRefresh} className="mt-4">
              Try Again
            </Button>
          </div>
        </div>
      ) : isDemoMode ? (
        // Demo visualization when no real Power BI URL
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary via-muted to-secondary">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" style={{ backgroundSize: '30px 30px' }} />
          
          {/* Animated demo chart */}
          <div className="relative w-full h-full p-8 pt-16">
            <div className="h-full flex items-end justify-around gap-3 px-8">
              {[35, 58, 42, 75, 50, 68, 85, 45, 62, 78, 52, 90].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 bg-primary/30 rounded-t-lg animate-pulse-slow"
                  style={{ 
                    height: `${height}%`,
                    animationDelay: `${i * 150}ms`
                  }}
                >
                  <div 
                    className="w-full bg-primary rounded-t-lg transition-all duration-1000"
                    style={{ height: `${Math.random() * 30 + 70}%` }}
                  />
                </div>
              ))}
            </div>
            
            {/* Demo overlay text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass-card p-6 text-center">
                <p className="text-lg font-medium mb-2">Power BI Dashboard</p>
                <p className="text-sm text-muted-foreground">
                  Connect your Power BI embed URL to view live data
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 w-full h-full"
          frameBorder="0"
          allowFullScreen
          onLoad={() => setIsLoading(false)}
          onError={() => setError("Failed to load dashboard")}
        />
      )}

      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <RefreshCw className="h-8 w-8 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      )}
    </div>
  );
}

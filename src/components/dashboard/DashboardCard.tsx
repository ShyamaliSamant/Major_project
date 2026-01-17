import { Link } from "react-router-dom";
import { Eye, Clock, RefreshCw, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Dashboard } from "@/types/dashboard";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  dashboard: Dashboard;
  index?: number;
}

export function DashboardCard({ dashboard, index = 0 }: DashboardCardProps) {
  return (
    <Link
      to={`/dashboard/${dashboard.id}`}
      className="group block animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <article className="glass-card-hover h-full p-5 flex flex-col">
        {/* Thumbnail Preview */}
        <div className="relative aspect-video mb-4 rounded-lg bg-gradient-to-br from-secondary to-muted overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-20" style={{ backgroundSize: '20px 20px' }} />
          
          {/* Mock Chart Visualization */}
          <div className="absolute inset-4 flex items-end justify-between gap-1">
            {[40, 65, 45, 80, 55, 70, 90, 60].map((height, i) => (
              <div
                key={i}
                className="flex-1 bg-primary/40 rounded-t transition-all duration-300 group-hover:bg-primary/60"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          {/* Status Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {dashboard.isLive && (
              <Badge variant="live" className="text-[10px]">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1" />
                LIVE
              </Badge>
            )}
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-background/90 backdrop-blur-sm rounded-full p-3">
              <ExternalLink className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-2">
            <Badge variant="category" className="text-[10px]">
              {dashboard.category}
            </Badge>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
              {dashboard.source}
            </span>
          </div>

          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {dashboard.name}
          </h3>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
            {dashboard.description}
          </p>

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/50">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {dashboard.views.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <RefreshCw className="h-3.5 w-3.5" />
                {dashboard.refreshInterval}m
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {dashboard.lastUpdated}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

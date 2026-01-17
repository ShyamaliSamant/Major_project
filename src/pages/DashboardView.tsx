import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Eye, Clock, RefreshCw, Share2, ExternalLink } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PowerBIEmbed } from "@/components/dashboard/PowerBIEmbed";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { mockDashboards } from "@/data/mockDashboards";

const DashboardViewPage = () => {
  const { id } = useParams<{ id: string }>();
  const dashboard = mockDashboards.find((d) => d.id === id);
  
  const relatedDashboards = mockDashboards
    .filter((d) => d.id !== id && d.category === dashboard?.category)
    .slice(0, 3);

  if (!dashboard) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Dashboard Not Found</h1>
            <Button asChild>
              <Link to="/dashboards">Back to Dashboards</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <section className="py-8 md:py-12">
          <div className="container px-4">
            {/* Breadcrumb */}
            <div className="mb-6">
              <Link
                to="/dashboards"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboards
              </Link>
            </div>

            {/* Dashboard Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="category">{dashboard.category}</Badge>
                  {dashboard.isLive && (
                    <Badge variant="live">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1" />
                      LIVE
                    </Badge>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                  {dashboard.name}
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  {dashboard.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href={dashboard.embedUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Open in Power BI
                  </a>
                </Button>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 mb-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                {dashboard.views.toLocaleString()} views
              </span>
              <span className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Refreshes every {dashboard.refreshInterval} minutes
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Last updated: {dashboard.lastUpdated}
              </span>
              <span className="text-xs uppercase tracking-wider">
                Source: {dashboard.source}
              </span>
            </div>

            {/* Power BI Embed */}
            <PowerBIEmbed
              embedUrl={dashboard.embedUrl}
              title={dashboard.name}
              refreshInterval={dashboard.refreshInterval}
            />

            {/* Related Dashboards */}
            {relatedDashboards.length > 0 && (
              <div className="mt-16">
                <h2 className="text-xl font-bold mb-6">Related Dashboards</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedDashboards.map((d, i) => (
                    <DashboardCard key={d.id} dashboard={d} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardViewPage;

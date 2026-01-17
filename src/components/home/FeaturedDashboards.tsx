import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { mockDashboards } from "@/data/mockDashboards";

export function FeaturedDashboards() {
  const featured = mockDashboards.slice(0, 4);

  return (
    <section className="py-20 bg-card/30">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Featured Dashboards
            </h2>
            <p className="text-muted-foreground max-w-lg">
              Explore our most popular real-time dashboards across various categories.
            </p>
          </div>
          <Button variant="outline" asChild className="self-start md:self-auto">
            <Link to="/dashboards">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((dashboard, index) => (
            <DashboardCard key={dashboard.id} dashboard={dashboard} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

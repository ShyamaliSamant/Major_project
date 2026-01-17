import { Link } from "react-router-dom";
import { TrendingUp, ShoppingCart, Megaphone, Settings, Users } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { mockCategories, mockDashboards } from "@/data/mockDashboards";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  ShoppingCart,
  Megaphone,
  Settings,
  Users,
};

const CategoriesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <section className="py-12 md:py-20">
          <div className="container px-4">
            <div className="max-w-2xl mb-12">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Dashboard Categories
              </h1>
              <p className="text-muted-foreground">
                Browse dashboards by category to find exactly what you're looking for.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCategories.map((category, index) => {
                const Icon = iconMap[category.icon] || TrendingUp;
                const categoryDashboards = mockDashboards.filter(
                  (d) => d.category === category.id
                );
                const liveCount = categoryDashboards.filter((d) => d.isLive).length;

                return (
                  <Link
                    key={category.id}
                    to={`/dashboards?category=${category.id}`}
                    className="group glass-card-hover p-6 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      {liveCount > 0 && (
                        <span className="text-xs text-emerald-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                          {liveCount} live
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">
                      {categoryDashboards.length} dashboard{categoryDashboards.length !== 1 ? 's' : ''} available
                    </p>

                    <div className="flex -space-x-2">
                      {categoryDashboards.slice(0, 3).map((d) => (
                        <div
                          key={d.id}
                          className="w-8 h-8 rounded-full bg-secondary border-2 border-card flex items-center justify-center text-xs font-medium"
                        >
                          {d.name.charAt(0)}
                        </div>
                      ))}
                      {categoryDashboards.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs font-medium text-primary">
                          +{categoryDashboards.length - 3}
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CategoriesPage;

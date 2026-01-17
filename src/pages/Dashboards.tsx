import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { CategoryFilter } from "@/components/dashboard/CategoryFilter";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { mockDashboards, mockCategories } from "@/data/mockDashboards";

const DashboardsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredDashboards = useMemo(() => {
    return mockDashboards.filter((dashboard) => {
      const matchesSearch =
        dashboard.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dashboard.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || dashboard.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <section className="py-12 md:py-20">
          <div className="container px-4">
            {/* Header */}
            <div className="max-w-2xl mb-10">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                All Dashboards
              </h1>
              <p className="text-muted-foreground">
                Browse and explore all available real-time Power BI dashboards.
              </p>
            </div>

            {/* Filters */}
            <div className="space-y-6 mb-10">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              <CategoryFilter
                categories={mockCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            {/* Results */}
            {filteredDashboards.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredDashboards.map((dashboard, index) => (
                  <DashboardCard key={dashboard.id} dashboard={dashboard} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  No dashboards found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardsPage;

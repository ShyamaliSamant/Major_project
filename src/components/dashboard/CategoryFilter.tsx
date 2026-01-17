import { cn } from "@/lib/utils";
import { TrendingUp, ShoppingCart, Megaphone, Settings, Users, LayoutGrid } from "lucide-react";
import type { DashboardCategory } from "@/types/dashboard";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  ShoppingCart,
  Megaphone,
  Settings,
  Users,
};

interface CategoryFilterProps {
  categories: DashboardCategory[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
          selectedCategory === null
            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        )}
      >
        <LayoutGrid className="h-4 w-4" />
        All
      </button>
      
      {categories.map((category) => {
        const Icon = iconMap[category.icon] || LayoutGrid;
        const isSelected = selectedCategory === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              isSelected
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            <Icon className="h-4 w-4" />
            {category.name}
            <span className={cn(
              "ml-1 text-xs px-1.5 py-0.5 rounded-full",
              isSelected ? "bg-primary-foreground/20" : "bg-muted"
            )}>
              {category.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

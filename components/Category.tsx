'use client'

import { topCategoryStyles } from "@/constants";
import { cn } from "@/lib/utils";
import { Progress } from "./ui/progress";
import {
  Coffee,
  Plane,
  ShoppingBag,
} from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  "Food and Drink": Coffee,
  Travel: Plane,
  default: ShoppingBag,
}

const Category = ({ category }: CategoryProps) => {
  const styles =
    topCategoryStyles[category.name as keyof typeof topCategoryStyles] ||
    topCategoryStyles.default;

  const Icon = categoryIcons[category.name] ?? categoryIcons.default;
  const pct = Math.round((category.count / category.totalCount) * 100)

  return (
    <div
      className="flex gap-3 p-3 rounded-xl transition-all"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <figure className="flex-center size-9 rounded-xl shrink-0"
        style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}>
        <Icon className="size-4 text-violet-400" />
      </figure>

      <div className="flex w-full flex-1 flex-col gap-2">
        <div className="flex justify-between text-xs">
          <h2 className="font-medium text-white">{category.name}</h2>
          <h3 className="font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {category.count} txns
          </h3>
        </div>
        <div className="h-1.5 w-full rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.08)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #7C3AED, #4F46E5)',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Category;
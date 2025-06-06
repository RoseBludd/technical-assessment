import dummyProducts from "@/constant/data";
import { Metric } from "@/types/products";

export const generateMetrics = (): Metric[] => {
  const totalRevenue = dummyProducts
    .filter((p) => p.status === "active")
    .reduce((sum, p) => sum + p.price * p.stock, 0);

  const totalProducts = dummyProducts.filter(
    (p) => p.status === "active"
  ).length;

  const avgRating =
    dummyProducts
      .filter((p) => p.status === "active")
      .reduce((sum, p) => sum + p.rating, 0) / totalProducts || 0;

  const totalReviews = dummyProducts
    .filter((p) => p.status === "active")
    .reduce((sum, p) => sum + p.reviews, 0);

  return [
    {
      id: 1,
      title: "Total Revenue",
      value: Math.round(totalRevenue),
      change: -10,
      trend: Math.random() > 0.5 ? "up" : "down",
      icon: "💰",
      description: `vs last month `,
    },
    {
      id: 2,
      title: "Active Products",
      value: totalProducts,
      change: 5,
      trend: Math.random() > 0.5 ? "up" : "down",
      icon: "📦",
      description: `vs last month`,
    },
    {
      id: 3,
      title: "Average Rating",
      value: parseFloat(avgRating.toFixed(2)),
      change: 0.2,
      trend: Math.random() > 0.5 ? "up" : "down",
      icon: "⭐",
      description: `vs last month`,
    },
    {
      id: 4,
      title: "Total Reviews",
      value: totalReviews,
      change: 12,
      trend: Math.random() > 0.5 ? "up" : "down",
      icon: "📝",
      description: `vs last month`,
    },
  ];
};
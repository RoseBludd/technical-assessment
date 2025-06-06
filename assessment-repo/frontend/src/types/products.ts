
export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  stock: number;
  rating: number;
  reviews: number;
  discount: number;
  createdAt: string;
  updatedAt: string;
  status: string;
  tags: string[];
  seller: {
    name: string;
    region: string;
  };
};


export type  Metric ={
  id: number;
  title: string;
  value: number;
  change: number;
  trend: string;
  icon: string;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    price: 999,
    description: "A powerful laptop"
  },
  {
    id: 2,
    name: "Phone",
    price: 699,
    description: "A modern smartphone"
  },
  {
    id: 3,
    name: "Headphones",
    price: 149,
    description: "Wireless headphones"
  }
];

export default products;

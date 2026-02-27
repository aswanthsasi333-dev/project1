export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: number;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 2999,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX522_.jpg",
    rating: 4,
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/61IMRs+o0iL._SX522_.jpg",
    rating: 5,
  },
  {
    id: 3,
    title: "Gaming Mouse",
    price: 999,
    image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._SX522_.jpg",
    rating: 4,
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    price: 1499,
    image: "https://m.media-amazon.com/images/I/71rA2zY+YJL._SX522_.jpg",
    rating: 4,
  },
];
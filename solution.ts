// solution: 1
function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  if (typeof value === "number") {
    return value * 10;
  }
  if (typeof value === "boolean") {
    return value;
  } else {
    return !value;
  }
}
const result1 = formatValue("hello world");

// solution 2
function getLength(value: string | number[]) {
  if (typeof value === "string") {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }
}
const result2 = getLength([1, 2, 4]);

// solution 3
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string | number {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}
const person = new Person("Smith", 50);

// solution 4
const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];
const filterByRating = (
  listOfBook: { title: string; rating: number }[]
): number[] | any => {
  return listOfBook.filter((book) => book.rating >= 4);
};

const resultBooks = filterByRating(books);

// solution 5
const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];

type TUsers = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (activeUsers: TUsers[]): TUsers[] => {
  return activeUsers.filter((activeUser) => activeUser.isActive);
};

const activeUserResult = filterActiveUsers(users);

// solution 6
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: "Yes",
};

type IsAvailable = "Yes" | "No";

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: IsAvailable;
}
const printBookDetails = (book: Book): string => {
  return `title: ${book.title}, author: ${book.author}, publishedYear: ${book.publishedYear}, 
  isAvailable: ${book.isAvailable}`;
};

printBookDetails(myBook);

// solution 8
const products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];

interface Products {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

const calculateTotalPrice = (products: Products[]): number => {
  if (products.length === 0) {
    return 0;
  }
  return products.reduce((total, product) => {
    const discount = product.discount ? product.discount : 0;
    const totalProducts = product.quantity * product.price;
    const productDiscount = totalProducts * (1 - discount / 100);

    return total + productDiscount;
  }, 0);
};
calculateTotalPrice(products);

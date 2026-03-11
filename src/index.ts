const greeting: string = "Hello, Node.js with TypeScript!";

function sum({ a, b }: { a: number; b: number }): number {
  return a + b;
}

// Call it by passing an object
const total = sum({ a: 2, b: 8 });

console.log(total); // 10
console.log(greeting);
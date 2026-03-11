Setting up a Node.js project with TypeScript involves initializing the project, installing necessary packages, and configuring the TypeScript compiler. This approach provides static typing for better code quality and scalability.
AppSignal Blog
AppSignal Blog
+1
Prerequisites
Ensure you have Node.js and npm installed on your system. You can verify this by running node -v and npm -v in your terminal.

Step-by-Step Setup

1.  Initialize a new project
    Create a new directory for your project and initialize it as an npm project.
    mkdir my-ts-node-app
    cd my-ts-node-app
    npm init -y
    This command creates a package.json file in your root directory.

2)Install TypeScript and Node.js type definitions
Install typescript as a development dependency. Node.js APIs (like fs, path, etc.) are in JavaScript, so you also need to install @types/node to provide TypeScript with the necessary type information for these built-in modules.

npm install --save-dev typescript @types/node

3)Create a TypeScript configuration file
Generate a default tsconfig.json file in your project's root directory using the TypeScript compiler's initialization command.

npx tsc --init

You can then modify the tsconfig.json file to suit your project's needs. Common options for a Node.js project include specifying the output directory (outDir), source directory (rootDir), and module system:

{
"compilerOptions": {
"target": "es2020",
"module": "commonjs",
"outDir": "./dist",
"rootDir": "./src",
"strict": true,
"esModuleInterop": true,
"skipLibCheck": true,
"forceConsistentCasingInFileNames": true
},
"include": ["src/**/*"],
"exclude": ["node_modules"]
}

4)Create your source directory and first TypeScript file
It is standard practice to place your source code in a src folder.

mkdir src
touch src/index.ts

Add some basic TypeScript code to src/index.ts (e.g., console.log('Hello, world!');).

5)Compile and run your code
TypeScript code needs to be compiled into JavaScript before Node.js can run it.

1. Compile: Run the TypeScript compiler using your configured options
   npx tsc

This creates a dist folder with the compiled index.js file.
2 . Run: Execute the compiled JavaScript file using Node.js.
node dist/index.js

Enhance Development Workflow (Recommended)
Manually compiling and running the code after every change is inefficient. Tools like ts-node and nodemon automate this process.

. Install Development Tools:
npm install --save-dev ts-node nodemon

. Add Development Script:
Add a dev script to your package.json file to watch for changes and restart the application automatically using nodemon and ts-node.

"scripts": {
"start": "tsc && node dist/index.js",
"dev": "nodemon --watch 'src/\*_/_' --exec 'ts-node' src/index.ts",
"build": "tsc",
"test": "echo \"Error: no test specified\" && exit 1"
},

Now, you can run your project in development mode with a single command:

npm run dev
This setup provides a robust foundation for building scalable Node.js applications with the benefits of TypeScript's type system.

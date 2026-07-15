/*

make fie :

git init
.gitignore file 
> node_modules
> dist


npm init
npm install typescript tsx @types/node --save-dev
npx tsc --init

prisma_press_backend
0.0.1
skip description 
entry point : server.ts
skip 
type : module


on tsconfig.json :

{
  "compilerOptions": {
    "outDir": "./dist",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "target": "ES2023",
    "types": ["node"],
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,
    "noUncheckedIndexedAccess": true,
    "strict": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true
  },

  "exclude": ["node_modules", "dist"]
}


gitignore : 
generated
.env


npx prisma
npx prisma init --output ../generated/prisma



setup database url inside .env

.env.example file setup -> just emaple 




if a package has dt -> means separate type declaration file need
if ts writen -> that maens type suppote with that file 


npm i express
npm i @types/express --save-dev
npm i bcryptjs
npm i cors
npm i @types/cors --save-dev
npm i cookie-parser
npm i @types/cookie-parser --save-dev
npm i http-status
npm i jsonwebtoken
npm i @types/jsonwebtoken --save-dev


 add this line on package.json
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build" : "tsc",
    "start"  : "node dist/server.js",


npm run build  -> to build 

then 

npm run dev


then insde src foledr : 

src/lib/prisma.ts
>
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };





npx prisma migrate dev
npx prisma generate


import prisma client again insde the prisma.ts



--------






*/
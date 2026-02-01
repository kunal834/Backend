Package.json-> Node install (npm init -y)
3rd party package -> package-lock.json 

// Express divide into commonjs and typemodule(ES6)
ES6 -> import 
Commonjs -> require("express)

// Nodemon (dynamic changes)
// Node filename 

// MVC Folder Structure 
Backend Folder Structure 
->node_modues (softwares files)
->Package.json (Developer Dependencies to understand what npm packages are installed in our project)
->Package-lock.json(Duplicate or in depth dependencies)

MVC folder Structure (core backend)
->Controllers(all Function files for various apis)
->Models(contain the database schema);
->Middleware(Contain the confirmation or we can say a test do that next function in that route could function well)
->lib(Database Connection String) or u can add diff data base strings also
like-> Mongodb.js, prisma 

Utils-> contain all third party integration (like cookie generation)
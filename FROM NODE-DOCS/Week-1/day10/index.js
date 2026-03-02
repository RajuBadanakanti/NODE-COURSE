/*   ****** DAY 10 — npm, package.json, dependencies, scripts ***** */

// check for version of node "npm -v"
// NODE PACKAGES installation "npm init -y"
// AUTO-SERVER STRAT global level installation "npm install -g nodemon"

/* What Is Chalk?
    Chalk is a Node.js library used to style and color text in the terminal.
Why Chalk? 
> Make Terminal Output Easy to Read
> Improve Developer Experience
> Better Debugging */

import chalk from "chalk";

console.log(chalk.green("Hello Rajuluuu! 🌟"));
console.log(chalk.blue("Day 10: npm mastery 🚀"));
console.log(chalk.red("ERROR"))
console.log(chalk)

//  ----------------------------------------------------------------------------
// When building backend (Node.js) apps, we often need secret data 
import dotenv from 'dotenv';

dotenv.config()

console.log("Secret Key:", process.env.SECRET_KEY);
console.log("Port:", process.env.PORT);
//  ----------------------------------------------------------------------------

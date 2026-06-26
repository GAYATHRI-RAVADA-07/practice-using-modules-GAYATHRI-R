const yargs = require("yargs/yargs");
const chalk = require("chalk");

const weatherData = {
    "New York": {
        temperature: "75°F",
        condition: "Sunny"
    },
    "Chicago": {
        temperature: "68°F",
        condition: "Cloudy"
    },
    "Los Angeles": {
        temperature: "85°F",
        condition: "Clear"
    },
    "St. Louis": {
        temperature: "78°F",
        condition: "Partly Cloudy"
    }
};

const argv = yargs(process.argv.slice(2))
    .option("city", {
        alias: "c",
        describe: "City name",
        type: "string",
        demandOption: true
    })
    .help()
    .argv;

const city = argv.city;

if (weatherData[city]) {
    console.log(chalk.blue.bold("\nWeather Report"));
    console.log(chalk.green(`City: ${city}`));
    console.log(chalk.yellow(`Temperature: ${weatherData[city].temperature}`));
    console.log(chalk.cyan(`Condition: ${weatherData[city].condition}`));
} else {
    console.log(chalk.red(`No weather data available for "${city}".`));
}
/*
==========================================
Written Response

1. Purpose of package.json:
   package.json stores information about the project,
   including its dependencies, scripts, version, and metadata.
   It allows npm to manage packages required by the application.

2. Why node_modules should not be in version control:
   The node_modules folder can become very large because it
   contains all installed packages. Since dependencies are
   already listed in package.json, other developers can
   reinstall them using npm install. Therefore, node_modules
   should be added to .gitignore.

3. Importance of npm install:
   When npm install is run, npm reads package.json and
   package-lock.json and downloads all required dependencies.
   This ensures every team member has the same packages and
   versions, making collaboration easier and preventing
   environment-related issues.
==========================================
*/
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

module.exports = {
  default: {
    require: [
      'steps/**/*.js',      // load all step definitions
      'support/**/*.js'     // load hooks/world
    ],
    format: ['progress', 'json:reports/cucumber-report.json'], // reporters
    publishQuiet: true,     // disable publishing banner
    paths: ['features/**/*.feature'] // feature file location
  }
};

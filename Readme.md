# Daily Walking Distance Tracker Tests

[![Coverage Status](https://coveralls.io/repos/github/TharakaRanathunga/Software-Testing-Deployment/badge.svg?branch=main)](https://coveralls.io/github/TharakaRanathunga/Software-Testing-Deployment?branch=main)

## Application

The assignment describes a daily walking tracker. Each record has a distance in kilometres and a date. Distances must be finite numbers from 0 to 20 inclusive. The tracker must show the total and average distance. Showing the shortest and longest walks, weekday, time, or an ISO timestamp adds useful detail, but time and ISO displays are optional. The tracker itself is not implemented; its requirements guide tests of the supplied utility library.

## MoSCoW prioritization

| Priority | Utility functions | Reason |
| --- | --- | --- |
| Must | `isFiniteNumber`, `inRange`, `sum`, `average`, `formatDate` | Validate a distance, enforce the accepted range, summarize walks, and label each record with its date. |
| Should | `min`, `max`, `getWeekday` | Show shortest/longest walks and a readable weekday. |
| Could | `formatTime`, `formatISO` | Provide optional local-time and machine-readable timestamp displays. |
| Won't | URL, color, temperature-conversion, and object-path utilities | These do not support the tracker requirements. |

The tests cover these ten prioritized functions, not every function in the library. Cases include typical and decimal values, zero, range boundaries, invalid numbers, and representative calendar and time values.

## Source-file priorities

The function priorities above are implemented in three source files:

| File priority | Source file | Why it was selected |
| --- | --- | --- |
| Must | `src/validation/numberValidationUtils.js` | `isFiniteNumber` and `inRange` check that each walking distance is valid. |
| Must | `src/math/statisticsUtils.js` | `sum` and `average` give the required summaries. `min` and `max` add the shortest and longest walks. |
| Must | `src/dates/formatDateUtils.js` | `formatDate` labels each record with its date. The same file provides the weekday and optional time and ISO formatting functions. |

The other files under `src/` were not selected because their array, collection, conversion, logic, object, string, and other utility functions do not support the tracker requirements. Other date, math, and validation files provide functions that are not needed for this application.

## Approach and implementation

I first described what the tracker must do, then ranked the related functions as Must, Should, Could, or Won't. The tests import the supplied functions and use Node's built-in test runner. They check normal values, decimal distances, limits, invalid inputs, and representative dates and times. The tests are kept in two files by the type of utility they cover. The supplied library code was not changed.

`npm test` runs the unit tests. `npm run test:coverage` runs them through `c8` and creates the LCOV report. GitHub Actions installs the dependencies, runs the coverage command, and uploads the report to Coveralls using GitHub's built-in token. The known `sum([])` and `min()` defects are recorded as issues and their regression checks are marked TODO until the implementation is fixed.

## Local setup and tests

The source and tests are version-controlled with Git and hosted in this public GitHub repository. Locally, the project uses Node.js 26, npm, and Node's built-in test runner. Install the development dependency and run the tests from the repository root:

```sh
npm ci
npm test
npm run test:coverage
```

`npm run test:coverage` uses `c8` to print a coverage summary and create `coverage/lcov.info`. The latest Coveralls badge reports **97% line coverage (110 of 114 executable lines)**.

## Unit test

The unit tests are split by the utilities they check:

| Test file | What it checks |
| --- | --- |
| `tests/walkingDistance.test.js` | `isFiniteNumber` and `inRange` for distance validation; `formatDate`, `formatTime`, `formatISO`, and `getWeekday` for date and time displays. |
| `tests/statisticsUtils.test.js` | `sum`, `average`, `min`, and `max` for walking-distance summaries. |

Running `npm test` currently reports **11 tests: 9 passing, 0 failing, and 2 TODO**. The TODO checks describe expected behavior for the known empty-input `sum` and `min` defects. They are kept visible but do not fail the test run; see the [issue reports](https://github.com/TharakaRanathunga/Software-Testing-Deployment/issues).

## GitHub Actions and Coveralls

The workflow in `.github/workflows/test.yml` runs on pushes, pull requests, and manual dispatch. It checks out the repository, sets up Node.js, installs dependencies with `npm ci`, runs the test suite with coverage, and uploads the LCOV report to Coveralls. A successful workflow run confirms these steps complete in GitHub Actions.

The badge above links to the repository's Coveralls report. Sign in to Coveralls with GitHub and claim the public repository if prompted. The workflow uses GitHub's built-in `GITHUB_TOKEN`, so no separate repository token is needed.

## Test findings

There are ten prioritized utility functions in the tests. Two expected-behavior checks are marked TODO because the supplied library has defects: `sum([])` throws instead of returning zero, and `min()` returns `NaN` for arrays with multiple values. The TODO tests do not fail the suite, so the findings are documented without changing the supplied library code.







The tests do not modify the supplied library implementation.

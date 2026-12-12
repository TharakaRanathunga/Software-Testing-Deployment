# Daily Walking Distance Tracker Tests

[![Coverage Status](https://coveralls.io/repos/github/TharakaRanathunga/Software-Testing-Deployment/badge.svg?branch=main)](https://coveralls.io/github/TharakaRanathunga/Software-Testing-Deployment?branch=main)

## Application

The imaginary application records a person's total walking distance for each day. It validates distance entries, summarizes totals and averages, and displays the date and time associated with each record. The application itself is not implemented; its requirements guide the utility-library tests.

## MoSCoW prioritization

| Priority | Utility functions | Reason |
| --- | --- | --- |
| Must | `isFiniteNumber`, `inRange`, `sum`, `average`, `formatDate` | Validate distance values, keep them within an allowed range, calculate totals and averages, and identify each day's record. |
| Should | `min`, `max`, `getWeekday` | Show the shortest and longest recorded distances and provide a readable weekday label. |
| Could | `formatTime`, `formatISO` | Add optional time-of-day and machine-readable timestamp displays. |
| Won't | URL, color, temperature-conversion, and object-path utilities | These do not support the stated walking-distance requirements. |

The ten prioritized functions above are tested in the repository's `tests/` directory. The cases cover ordinary distances, decimal values, zero, boundaries, invalid numeric values, and representative date/time formatting.

## Setup and tests

The project uses Node.js 26 and Node's built-in test runner. Install the development dependency with `npm ci`, then run either command from the repository root:

```sh
npm test
npm run test:coverage
```

The coverage command uses `c8` to generate a text summary and `coverage/lcov.info`. The GitHub Actions workflow in `.github/workflows/test.yml` runs the tests with coverage and uploads the LCOV report to Coveralls on pushes, pull requests, and manual runs.

One-time Coveralls setup: sign in to Coveralls with GitHub, open `TharakaRanathunga/Software-Testing-Deployment` in Coveralls, and click **Claim** in the repository settings. The first workflow upload created a coverage report, but Coveralls reported that no user is connected to the repository yet. The workflow uses GitHub's built-in `GITHUB_TOKEN`; no repository token needs to be added as a secret for this action.

## Known issues

- The library's `sum` function throws for an empty array. An expected-behavior test is marked TODO until the library handles an empty walking log.
- The library's `min` function returns `NaN` for non-empty arrays. Its expected-behavior test is marked TODO pending a fix.

The tests do not modify the supplied library implementation.

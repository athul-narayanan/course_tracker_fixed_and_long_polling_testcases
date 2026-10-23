# Course Tracker Load Tests

JMeter tests for the [Course Tracker API](https://github.com/athul-narayanan/course_tracker_api).

This repository contains test plans, input files, saved results, and HTML reports from local runs. The tests compare HTTP behaviour while the backend uses one of two test configurations.

## What is tested

The plans send course creation requests to a local API. Separate plans use 50, 100, and 300 JMeter threads.

The `fixed/` and `long/` directories identify the two backend configurations used for the comparison. They are test labels; the plans do not change the API's configuration themselves.

## Test settings

| Item | Setting |
| --- | --- |
| Request | Course creation through the API. |
| Thread counts | 50, 100, and 300. |
| Ramp-up | 10 seconds. |
| Loops | One per thread. |
| Input | A course CSV in each test folder. |
| Output | A JMeter result file and HTML report. |

Threads represent simulated users. Since the plans use one loop and a ramp-up period, the thread count is not a measurement of sustained concurrent traffic.

## Tools

- Apache JMeter.
- A Java version supported by the installed JMeter version.
- A local development instance of Course Tracker API.

## Repository layout

| Folder | Test |
| --- | --- |
| `fixed/course_load_test_50_users/` | 50-thread fixed configuration test. |
| `fixed/course_load_test_100_users/` | 100-thread fixed configuration test. |
| `fixed/course_load_test_300_users/` | 300-thread fixed configuration test. |
| `long/course_load_test_50_users/` | 50-thread long configuration test. |
| `long/course_load_test_100_users/` | 100-thread long configuration test. |
| `long/course_load_test_300_users/` | 300-thread long configuration test. |

Each folder includes:

- A `.jmx` test plan.
- `course_data.csv` for the test input.
- A saved `.jtl` result file.
- A generated report folder.

## Before running

Prepare a local API instance and its dependencies. Set the backend test configuration to match the plan you intend to run.

Use generated sample course data that matches the development catalogue. Each run adds course records, so use a separate development database.

For a useful comparison, keep the machine, database state, and input data consistent between runs.

## Run from the command line

Clone the repository:

```bash
git clone https://github.com/athul-narayanan/course_tracker_fixed_and_long_polling_testcases.git
cd course_tracker_fixed_and_long_polling_testcases
```

Run JMeter from the test folder so it can find the input CSV:

```bash
cd fixed/course_load_test_50_users
jmeter -n -t course_test_50.jmx   -l local_run.jtl   -e -o local_report
```

Use a new result filename and an empty report directory for each run.

For another scenario, open the matching folder and use its test plan. Change the API's test configuration separately when switching between `fixed` and `long`.

## View reports

After a new run, open `local_report/index.html`.

The saved reports are under `report_50/`, `report_100/`, or `report_300/` inside each scenario folder. Open the relevant `index.html` after downloading the repository.

## Saved results

These figures come from the existing reports' `statistics.json` files. They have not been rerun for this README.

| Configuration | Threads | Requests | Failed requests | Average response time (ms) |
| --- | --- | --- | --- | --- |
| fixed | 50 | 50 | 11 | 738.26 |
| fixed | 100 | 100 | 23 | 648.17 |
| fixed | 300 | 300 | 71 | 587.64 |
| long | 50 | 50 | 11 | 755.36 |
| long | 100 | 100 | 23 | 692.59 |
| long | 300 | 300 | 71 | 575.93 |

The stored runs include failed requests. Their causes need to be checked in the result files and development logs before using these figures to compare the configurations.

## Reading the results

| Metric | Meaning |
| --- | --- |
| Response time | Time taken for an HTTP request to complete. |
| Throughput | Requests handled per second during the run. |
| Error rate | Share of requests marked as failed. |
| Percentiles | Response times below which a stated share of requests finished. |

Check response times together with errors. A lower average alone is not enough to conclude that a configuration performs better.

These are local HTTP measurements. Separate checks are needed for background processing and notification delivery. The reports should not be presented as production capacity figures.

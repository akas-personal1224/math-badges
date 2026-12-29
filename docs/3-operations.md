# 3. Operations: release it and keep it healthy

## Release
Merging into `main` runs the tests, deploys the site, then runs a smoke test on the live site.

## Is it healthy?
Open the Actions tab. All three jobs should be green: test, deploy, smoke-test-live-site.

## If a release is bad
1. Open the merged pull request and choose Revert.
2. Merge the new pull request that GitHub makes. This deploys the older version.
3. Open an issue that describes the bug, and add a test that would have caught it.

## Release log
| Date | Pull request | Smoke test passed? | Notes |
| --- | --- | --- | --- |
| | | | |

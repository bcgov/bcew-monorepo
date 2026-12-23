# BCEW Monorepo

[![Quality gate status](https://sonarcloud.io/api/project_badges/measure?project=bcgov_bcew-monorepo&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=bcgov_bcew-monorepo)

The BCEW monorepo brings together WordPress themes, plugins, shared packages,
and development tooling for BC Government websites. It addresses the overhead
of maintaining related projects in separate repositories by sharing build,
test, and release infrastructure while preserving project histories and
allowing themes and plugins to be released independently.

The workspace is coordinated by Nx, with pnpm and Composer managing JavaScript
and PHP dependencies. WordPress development and testing use WordPress Scripts,
`wp-env`, and Docker; GitHub Actions runs quality checks, tests, and releases.
The documentation portal is built with VitePress. Released packages are
published through GitHub Releases and the Composer package index.

## Links

- [Documentation site](https://bcgov.github.io/bcew-monorepo/docs/)
- [GitHub Releases](https://github.com/bcgov/bcew-monorepo/releases)
- [Composer package index (`packages.json`)](https://bcgov.github.io/bcew-monorepo/packages.json)
- Source: [plugins](./plugins/), [themes](./themes/), and [shared packages](./packages/)
- Workspace configuration: [package.json](./package.json) and [pnpm-workspace.yaml](./pnpm-workspace.yaml)
- [Report an issue or request a feature](https://github.com/bcgov/bcew-monorepo/issues/new/choose)

## Contributing

Contributions are welcome through issues and pull requests. Start with the
appropriate [issue template](https://github.com/bcgov/bcew-monorepo/issues/new/choose),
then describe the affected project, the change, and how it was validated in
your pull request. Run the checks relevant to the projects you changed.

See the [Developer documentation](https://bcgov.github.io/bcew-monorepo/docs/developer)
for workspace guidance and [CI/CD documentation](https://bcgov.github.io/bcew-monorepo/docs/ci-cd)
for the checks and release workflows.

## License

Licensing is defined per project; check its `LICENSE` file and `package.json`.
For example, the [BCEW Starter Theme is licensed under Apache 2.0](./themes/bcew-starter-theme/LICENSE).
The root [package.json](./package.json) declares
[GPL-2.0-or-later](https://spdx.org/licenses/GPL-2.0-or-later.html), which does
not replace the license for an individual project.

# Security Policy

This repository contains WordPress themes, plugins, and shared components developed for the BC Government WordPress Service.

Security vulnerabilities affecting these projects should be reported privately to allow the development team to investigate and address them before public disclosure.

## Supported Versions

The following versions are supported for security updates.

| Version | Project (plugin/theme) | Supported |
| ------- | ---------------------- | --------- |
| 1.x | bcew-blocks | :white_check_mark: |
| 1.x | bcew-chefs-embed | :white_check_mark: |
| >= 1.2 | bcew-document-repository | :white_check_mark: |
| >= 2.19 | bcew-plugin | :white_check_mark: |
| >= 1.3 | bcew-search | :white_check_mark: |
| >= 1.17 | bcew-theme | :white_check_mark: |
| 1.x | bcew-starter-theme | :white_check_mark: |

Versions outside these supported ranges are not covered by this policy.

## Reporting a Vulnerability

If you discover a security vulnerability in this repository, please report it privately.

**Do not disclose security vulnerabilities through public GitHub issues, pull requests, or discussions.**

### How to Report

1. Navigate to the repository's [Security page](https://github.com/bcgov/bcew-monorepo/security).
2. Select **Report a vulnerability**, if private vulnerability reporting is enabled.
3. Provide sufficient information to help the development team investigate the issue.

Include the following information where available:

- Affected project, component, and version.
- Description of the vulnerability and its potential impact.
- Steps to reproduce the issue.
- Relevant logs, screenshots, or proof-of-concept details.
- Any known conditions required to exploit the vulnerability.

Do not include credentials, access tokens, personal information, or other sensitive information in the report unless an appropriate secure method of sharing has been established.

### What to Expect

The development team will review reported vulnerabilities and determine appropriate next steps based on the nature and potential impact of the issue.

Depending on the findings, remediation may include:

- Updating vulnerable dependencies.
- Correcting affected WordPress themes, plugins, or shared components.
- Adding regression tests.
- Releasing updated versions of affected projects.

Information about confirmed vulnerabilities and fixes may be published after appropriate remediation and disclosure decisions have been made.

## Security Considerations

Security reports may concern:

- WordPress themes and plugins maintained in this repository.
- Third-party PHP and JavaScript dependencies.
- Authentication, authorization, and access controls.
- Input validation, output escaping, and data handling.
- Cross-site scripting (XSS), cross-site request forgery (CSRF), and injection vulnerabilities.
- Build processes, GitHub Actions workflows, and dependency management.
- Exposure of credentials, secrets, or sensitive information.

Security issues affecting WordPress core or third-party packages should also be reported to their respective maintainers through their established security reporting processes.

## Responsible Disclosure

Please allow the development team an opportunity to investigate and address reported vulnerabilities before publicly disclosing technical details.

We appreciate responsible security research that helps protect BC Government WordPress services and their users.

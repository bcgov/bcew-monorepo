#!/usr/bin/env bash
set -euo pipefail

# Navigate to the monorepo root.
cd "$(dirname "$0")/.."

# Load environment variables.
set -a
source .env
set +a

# Ensure PHP_VERSION is defined.
: "${COMPOSER_PLATFORM_PHP_VERSION:?COMPOSER_PLATFORM_PHP_VERSION must be defined in .env}"

# Update only top-level project composer.json files.
for file in plugins/*/composer.json themes/*/composer.json packages/*/composer.json; do
    # Skip unmatched glob patterns.
    [[ -f "$file" ]] || continue

    echo "Updating $file to PHP $COMPOSER_PLATFORM_PHP_VERSION"

    composer config platform.php "$COMPOSER_PLATFORM_PHP_VERSION" \
        --working-dir="$(dirname "$file")"
done

echo "Composer platform versions synchronized."

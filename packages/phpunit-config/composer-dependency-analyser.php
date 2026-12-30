<?php

use ShipMonk\ComposerDependencyAnalyser\Config\Configuration;
use ShipMonk\ComposerDependencyAnalyser\Config\ErrorType;

require_once 'vendor/php-stubs/wordpress-stubs/wordpress-stubs.php';

return ( new Configuration() )
    ->ignoreUnknownClasses( [ 'WP_UnitTestCase' ] )
    ->ignoreErrorsOnPackage( 'php-stubs/wordpress-stubs', [ ErrorType::DEV_DEPENDENCY_IN_PROD ] )
    ->disableReportingUnmatchedIgnores();

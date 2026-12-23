<?php
/**
 * Plugin Name:       <%= name %>
 * Plugin URI:        https://github.com/bcgov/bcew-monorepo/plugins/<%= slug %>
 * Description:       <%= description %>
 * Version:           1.0.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            govwordpress@gov.bc.ca
 * License:           Apache License version 2.0
 * License URI:       https://www.apache.org/licenses/LICENSE-2.0
 * Text Domain:       <%= slug %>
 *
 * @package <%= slug %>
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Load Composer autoloader and verify required class exists.
 * If the autoloader or the required class is missing, halt plugin execution.
 */
$autoloader_path = __DIR__ . '/vendor/autoload.php';
if ( file_exists( $autoloader_path ) ) {
    require_once $autoloader_path;
}

if ( ! class_exists( 'Bcew\\<%= phpNamespace %>\\Setup' ) ) {
    wp_die( "Class Bcew\\<%= phpNamespace %>\\Setup doesn't exists" );
}
use Bcew\<%= phpNamespace %>\Setup;
$setup = new Setup();
$setup->init();

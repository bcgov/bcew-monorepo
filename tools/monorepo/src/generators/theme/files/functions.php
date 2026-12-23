<?php
/**
 * Theme functions and definitions
 *
 * @package <%= phpNamespace %>
 */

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

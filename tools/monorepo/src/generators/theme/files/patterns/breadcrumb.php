<?php
/**
 * Title: Breadcrumb
 * Slug: <%= slug %>/breadcrumb
 * Inserter: no
 *
 * @package <%= phpNamespace %>
 */
require_once ABSPATH . 'wp-admin/includes/plugin.php';
if ( is_plugin_active( 'bcew-plugin/bcew-plugin.php' ) ) :
	?>
    <!-- wp:design-system-wordpress-plugin/breadcrumb /-->
	<?php
 endif;
?>

<?php
namespace Bcew\<%= phpNamespace %>;

/**
 * Setup class, used for initiating theme.
 */
class Setup {

    /**
     * Init function, that loads all the hooks and setup for theme.
     *
     * @return void
     */
    public function init(): void {
        add_action( 'init', [ $this, 'wordpress_init' ] );
        add_action( 'init', [ $this, 'register_blocks' ] );
    }

    /**
     * Init function for WordPress init.
     *
     * @return void
     */
    public function wordpress_init(): void {
    }

    /**
     * Register any blocks.
     *
     * @return void
     */
    public function register_blocks(): void {
        $build_dir = plugin_dir_path( __DIR__ ) . 'dist/';
        // Use glob to find all block.json files in the subdirectories of the build folder.
        $block_files = glob( $build_dir . '*/block.json' );
        $block_files = false === $block_files ? array() : $block_files;

        // Loop through each block.json file.
        foreach ( $block_files as $block_file ) {
            register_block_type_from_metadata( $block_file );
        }
    }
}

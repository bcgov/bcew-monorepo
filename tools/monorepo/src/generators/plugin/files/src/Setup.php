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

    }

    /**
     * Init function for wordpress init.
     *
     * @return void
     */
    public function wordpress_init(): void {
    
    }
}

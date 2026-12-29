<?php
namespace Bcew\DocumentRepository\Tests;

use WP_UnitTestCase;

/**
 * SitemapEntries class
 */
class SitemapEntriesTest extends WP_UnitTestCase {

	/**
	 * Registering document taxonomy `document_category` for all tests.
	 *
	 * @return void
	 */
	public function set_up(): void {
		parent::set_up();

		register_taxonomy(
			'document_category',
			[ 'document' ],
			[
				'public'       => true,
				'show_in_rest' => true,
				'rewrite'      => true,
			]
		);
	}


	/**
	 * Tests to make sure any document taxonomy is excluded from sitemap.
	 *
	 * @return void
	 */
	public function test_document_taxonomy_excluded_from_sitemap(): void {
        // Create a document.
        $post_id = self::factory()->post->create(
            [
				'post_type'   => 'document',
				'post_status' => 'publish',
			]
        );

        // Create and assign a taxonomy term.
        $term = wp_insert_term( 'Test Category', 'document_category' );
        $this->assertNotWPError( $term );

        wp_set_object_terms(
            $post_id,
            $term['term_id'],
            'document_category'
        );

        $provider = wp_sitemaps_get_server()->registry->get_provider( 'taxonomies' );

		$this->assertArrayNotHasKey(
			'document_category',
			$provider->get_object_subtypes()
		);
    }

	/**
	 * Tests to make sure that non `document` taxonomies are still in the sitemap.
	 *
	 * @return void
	 */
	public function test_non_document_taxonomy_doesnt_get_excluded_from_sitemap(): void {
        // Create a document.
        $post_id = self::factory()->post->create(
            [
				'post_type'   => 'post',
				'post_status' => 'publish',
			]
        );

        // Create and assign a taxonomy term.
        $term = wp_insert_term( 'Test Post Category', 'category' );
        $this->assertNotWPError( $term );

        wp_set_object_terms(
            $post_id,
            $term['term_id'],
            'category'
        );

        $provider = wp_sitemaps_get_server()->registry->get_provider( 'taxonomies' );
		$this->assertArrayHasKey(
			'category',
			$provider->get_object_subtypes()
		);
    }
}

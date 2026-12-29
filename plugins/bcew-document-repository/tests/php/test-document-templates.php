<?php

namespace Bcew\DocumentRepository\Tests;

use WP_UnitTestCase;

/**
 * DocumentTemplateTest class.
 */
class DocumentTemplateTest extends WP_UnitTestCase {

    /**
     * Redirects variable.
     *
     * @var array
     */
    private array $redirects = [];

    /**
     * Setup function.
     *
     * @return void
     */
    public function set_up(): void {
        parent::set_up();
        $this->redirects = [];
        // Capture redirects and prevent headers from being sent.
        add_filter( 'wp_redirect', [ $this, 'capture_redirect' ], 10, 2 );
    }

    /**
     * Teardown function.
     *
     * @return void
     */
    public function tear_down(): void {
        remove_filter( 'wp_redirect', [ $this, 'capture_redirect' ], 10 );
        parent::tear_down();
    }

    /**
     * Helper hook wp_redirect function to capture the redirects.
     *
     * @param string $location The location.
     * @param int    $status The status.
     * @return bool
     */
    public function capture_redirect( string $location, int $status ) {
        $this->redirects[] = [
            'location' => $location,
            'status'   => $status,
        ];

        // Cancel the redirect so PHPUnit can continue.
        return false;
    }

    /**
     * Tests document redirects, with valid document url meta.
     *
     * @return void
     */
    public function test_document_with_file_url_redirects(): void {
        $post_id = self::factory()->post->create(
            [
				'post_type'   => 'document',
				'post_status' => 'publish',
			]
        );

        $document_url = 'http://localhost/document.pdf';

        update_post_meta(
            $post_id,
            'document_file_url',
            $document_url
        );

        $this->go_to( home_url( '/?post_type=document&p=' . $post_id ) );
        $this->assertTrue( is_singular( 'document' ) );
        do_action( 'template_redirect' );
        $this->assertSame(
            [
				[
					'location' => $document_url,
					'status'   => 302,
				],
			],
            $this->redirects
        );
    }

    /**
     * Tests without file url meta.
     *
     * @return void
     */
    public function test_document_without_file_url_does_not_redirect(): void {
        $post_id = self::factory()->post->create(
            [
				'post_type'   => 'document',
				'post_status' => 'publish',
			]
        );

        $this->go_to( home_url( '/?post_type=document&p=' . $post_id ) );
        $this->assertTrue( is_singular( 'document' ) );
        do_action( 'template_redirect' );
        $this->assertEmpty( $this->redirects );
    }

    /**
     * Tests document cpt with no empty document url meta.
     *
     * @return void
     */
    public function test_document_with_empty_file_url_does_not_redirect(): void {
        $post_id = self::factory()->post->create(
            [
				'post_type'   => 'document',
				'post_status' => 'publish',
			]
        );

        update_post_meta( $post_id, 'document_file_url', '' );
        $this->go_to( home_url( '/?post_type=document&p=' . $post_id ) );
        $this->assertTrue( is_singular( 'document' ) );
        do_action( 'template_redirect' );
        $this->assertEmpty( $this->redirects );
    }

    /**
     * Regular post does not redirect.
     *
     * @return void
     */
    public function test_regular_post_does_not_redirect(): void {
        $post_id = self::factory()->post->create(
            [
				'post_type'   => 'post',
				'post_status' => 'publish',
			]
        );

        // Even with the same metadata, regular posts should not redirect.
        update_post_meta(
            $post_id,
            'document_file_url',
            'http://localhost/document.pdf'
        );

        $this->go_to( home_url( '/?p=' . $post_id ) );

        $this->assertTrue( is_singular( 'post' ) );

        do_action( 'template_redirect' );

        $this->assertEmpty( $this->redirects );
    }
}

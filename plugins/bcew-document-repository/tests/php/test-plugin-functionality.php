<?php
namespace Bcew\DocumentRepository\Tests;

use WP_UnitTestCase;

   /**
    * Class PluginFunctionalityTest
    *
    * @package Bcew\DocumentRepository
    */
class PluginFunctionalityTest extends WP_UnitTestCase {
	/**
	 * Tests that the document repository class loads under the expected namespace.
	 */
	public function test_document_repository_class_loads_with_expected_namespace(): void {
		$this->assertTrue( class_exists( \Bcew\DocumentRepository\DocumentRepository::class ) );
		$this->assertTrue( post_type_exists( 'document' ) );
	}

	/**
	 * Tests if the plugin is properly loaded and activated.
	 * A simple test to verify WordPress test environment is working
	 */
	public function test_create_document_repository_entry(): void {

		// Create a test post with specific content.
		$post_title   = 'Test Post ' . time(); // Add timestamp to make it unique.
		$post_content = 'This is test content created at ';
		$post_id      = 0;
		if ( post_type_exists( 'document' ) ) {
			$post_id = wp_insert_post(
				[
					'post_title'   => $post_title,
					'post_content' => $post_content,
					'post_status'  => 'publish',
					'post_type'    => 'document',
				]
			);
		}

		// Verify post was created successfully.
		$this->assertNotFalse( $post_id, 'Should be able to create a post' );
		$this->assertIsInt( $post_id, 'Post ID should be an integer' );

		// Verify we can retrieve the post.
		$post = get_post( $post_id );
		$this->assertNotNull( $post, 'Should be able to retrieve the post' );
		$this->assertEquals( $post_title, $post->post_title, 'Post title should match what we set' );
		$this->assertEquals( $post_content, $post->post_content, 'Post content should match what we set' );
	}
}

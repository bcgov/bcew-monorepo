<?php
namespace Bcew\Theme\Test;

use WP_UnitTestCase;

/**
 * Tests Copyright Template class
 */
class CopyrightTemplatePartTest extends WP_UnitTestCase {

	/**
	 * Tests copyright shortcode usage.
	 *
	 * @return void
	 */
	public function test_copyright_template_part_exists_and_renders(): void {
		$template_part = get_block_template(
			'bcew-theme//copyright',
			'wp_template_part'
		);

		$this->assertNotNull(
			$template_part,
			'The copyright template part should exist.'
		);

		$block  = '<!-- wp:template-part {"slug":"copyright","theme":"bcew-theme"} /-->';
		$output = do_blocks( $block );

		$this->assertStringContainsString(
			sprintf( '© %s Government of British Columbia.', wp_date( 'Y' ) ),
			$output,
			'The copyright template part should contain the copyright symbol.'
		);
		$this->assertNotEmpty(
			trim( $output ),
			'The copyright template part should produce © 2026 Government of British Columbia.'
		);
	}
}

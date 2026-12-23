<?php

/**
 * Class SearchQueryTest
 *
 * Tests search queries from end to end.
 */
class SearchQueryTest extends WP_UnitTestCase {

    /**
     * Tests normal search query with two terms.
     */
    public function test_search_query() {
        global $wpdb;

        $wpdb->flush();

        $this->go_to( '/?s=hello+world' );

        $this->assertSame( '', $wpdb->last_error );
    }

    /**
     * Tests very small search query consisting only of a stop word.
     * Previously caused a database error: "unknown column relevance_score."
     */
    public function test_stop_word_only_search_query() {
        global $wpdb;

        $wpdb->flush();

        $this->go_to( '/?s=a' );

        $this->assertSame( '', $wpdb->last_error );
    }
}

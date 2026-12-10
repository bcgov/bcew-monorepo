<?php

namespace Bcew\Plugin;

/**
 * Class ContentSecurityPolicy
 *
 * This class manages the Content Security Policy settings for the Design System Plugin.
 */
class ContentSecurityPolicy {



    const OPTION_PREFIX = 'dswp_csp_';

    const CSP_SETTINGS = [
        'default-src' => [
            'option'      => 'default_src',
            'title'       => 'Default-src Policy',
            'description' => 'Fallback whitelist item for most sources. Default includes: ',
            'default'     => "'self' gov.bc.ca *.gov.bc.ca data: *.twimg.com",
        ],
        'script-src'  => [
            'option'      => 'script_src',
            'title'       => 'Script-src Policy',
            'description' => 'Allowlist for script sources. Default includes: ',
            'default'     => "'self' 'unsafe-inline' 'unsafe-eval' gov.bc.ca *.gov.bc.ca *.twimg.com *.flickr.com",
        ],
        'style-src'   => [
            'option'      => 'style_src',
            'title'       => 'Style-src Policy',
            'description' => 'Allowlist for CSS stylesheet sources. Default includes: ',
            'default'     => "'self' 'unsafe-inline' *.twimg.com",
        ],
        'connect-src' => [
            'option'      => 'connect_src',
            'title'       => 'Connect-src Policy',
            'description' => 'Permitted origins for direct JavaScript connections. Default includes: ',
            'default'     => "'self' gov.bc.ca *.gov.bc.ca *.flickr.com",
        ],
        'img-src'     => [
            'option'      => 'img_src',
            'title'       => 'Img-src Policy',
            'description' => 'Restrict image sources. Default includes: ',
            'default'     => "'self' data: gov.bc.ca *.gov.bc.ca *.twimg.com *.staticflickr.com",
        ],
        'font-src'    => [
            'option'      => 'font_src',
            'title'       => 'Font-src Policy',
            'description' => 'Permitted sources for loading fonts. Default includes: ',
            'default'     => "'self' 'unsafe-inline' data:",
        ],
        'media-src'   => [
            'option'      => 'media_src',
            'title'       => 'Media-src Policy',
            'description' => 'Restrict origins for loading sound and video resources. Default includes: ',
            'default'     => "'self' 'unsafe-inline'",
        ],
        'frame-src'   => [
            'option'      => 'frame_src',
            'title'       => 'Frame-src Policy',
            'description' => 'Restrict permitted URLs for JavaScript workers and embedded frame contents. Default includes: ',
            'default'     => "'self' gov.bc.ca *.gov.bc.ca youtube.com *.youtube.com youtu.be",
        ],
    ];

    /**
     * Initializes the class by adding necessary actions and filters.
     */
    public function init() {
        add_filter( 'wp_headers', [ $this, 'add_csp_header' ] );
    }


    /**
     * Adds the Content Security Policy header to the response.
     * Skipped in the admin so core scripts/styles (e.g. wp) load correctly.
     *
     * @param array $headers Existing headers.
     * @return array Modified headers with CSP.
     */
    public function add_csp_header( $headers ) {
        // Do not apply CSP or HSTS in admin; it breaks script/style loading and causes "wp is not defined" etc.
        if ( is_admin() ) {
            return $headers;
        }

        $csp        = '';
        $white_list = [
            'upgrade-insecure-requests',
            'frame-ancestors' => "'self'",
        ];

        foreach ( self::CSP_SETTINGS as $key => $value ) {
            $option_value       = (string) get_option( self::OPTION_PREFIX . $value['option'] );
            $sources            = preg_split( '/\s+/', trim( $value['default'] . ' ' . $option_value ), -1, PREG_SPLIT_NO_EMPTY );
            $white_list[ $key ] = implode( ' ', array_unique( $sources ) );
        }

        foreach ( $white_list as $white_list_item => $rule ) {
            $csp .= sprintf( ' %s %s; ', is_string( $white_list_item ) ? $white_list_item : '', $rule );
        }
        $headers['Content-Security-Policy']   = trim( $csp );
        $headers['Strict-Transport-Security'] = 'max-age=10886400; preload';
        return $headers;
    }
}

<?php
/**
 * Media & Text layout controls.
 *
 * @package media-text-addon
 */

defined( 'ABSPATH' ) || exit;

/** Enqueue the editor controls. */
function ibrains_media_text_addon_editor_assets() {
	wp_enqueue_script(
		'media-text-addon-editor',
		plugin_dir_url( __FILE__ ) . 'index.js',
		array( 'wp-block-editor', 'wp-components', 'wp-compose', 'wp-element', 'wp-hooks', 'wp-i18n' ),
		filemtime( __DIR__ . '/index.js' )
	);
	wp_set_script_translations( 'media-text-addon-editor', 'media-text-addon', __DIR__ . '/languages' );
}
add_action( 'enqueue_block_editor_assets', 'ibrains_media_text_addon_editor_assets' );

/** Load the layouts for the editor and frontend. */
function ibrains_media_text_addon_block_style() {
	wp_enqueue_style(
		'media-text-addon-style',
		plugin_dir_url( __FILE__ ) . 'style.css',
		array(),
		filemtime( __DIR__ . '/style.css' )
	);
}
add_action( 'enqueue_block_assets', 'ibrains_media_text_addon_block_style' );

<?php
/**
 * Plugin Name: Media & Text Addon
 * Description: Adds layout controls to the Media & Text block.
 * Version: 0.1.0
 * Author: Rob Migchels
 * Author URI: https://robmigchels.com/
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html
 * Text Domain: media-text-addon
 *
 * @package media-text-addon
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'muplugins_loaded',
	static function () {
		if ( ! function_exists( 'ibrains_media_text_addon_editor_assets' ) ) {
			require_once __DIR__ . '/media-text-addon/media-text-addon.php';
		}
	}
);

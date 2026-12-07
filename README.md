# Media & Text Addon

Media & Text Addon adds **Show media on top** and **Show media on bottom** controls to the WordPress Media & Text block. The controls complement the block's existing left and right layouts and apply to both the editor and the front end.

## Requirements

- WordPress 6.5 or later
- PHP 7.4 or later
- The block editor and the built-in Media & Text block

This project is distributed as a must-use (MU) plugin. It does not need a build step or a package manager to run.

## Installation

1. Copy `media-text-addon.php` and the `media-text-addon/` directory into `wp-content/mu-plugins/`, creating that directory if necessary. On Bedrock, use `web/app/mu-plugins/`.
2. Confirm that the resulting paths include `mu-plugins/media-text-addon.php` and `mu-plugins/media-text-addon/index.js`.
3. Open the block editor and select a Media & Text block. The additional position controls appear in its toolbar.

WordPress loads the top-level file automatically; MU plugins do not need activation. If the iBrains MU bundle already loads this extension, the bundled copy takes precedence. Disable the bundled extension before using this copy on the same site.

## Usage

Select a Media & Text block, then choose the top or bottom icon in its toolbar. Choose one of the block's built-in left or right controls to return to a horizontal layout. The selected layout is stored as a CSS class in the block's saved content.

The bottom layout changes the visual order with CSS; the media remains before the text in the document reading order. Similarly, the extension may visually reposition its toolbar controls without changing their keyboard navigation order.

## Translations

The editor uses the `media-text-addon` text domain. A Dutch translation is included in `media-text-addon/languages/`. Contributions for other locales are welcome.

## Uninstallation

Remove the top-level PHP file and the `media-text-addon/` directory from `mu-plugins`. The plugin does not create database tables or settings. Layout classes already saved in posts remain in the content, but the plugin's layout styles and controls will no longer be available. Select a built-in left or right layout before removal if you want to clear those classes using the editor.

## Contributing

Issues and pull requests are welcome. Describe the WordPress and PHP versions, theme, browser, and steps to reproduce when reporting a problem. For changes, check the editor and front end with both vertical layouts, both horizontal layouts, and saved content after reloading the editor. Test with keyboard navigation and a screen reader when changing layout or toolbar behavior.

There is currently no automated test suite or build process in this repository. The JavaScript and CSS files are shipped directly.

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).

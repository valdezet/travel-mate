const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.js('resources/js/app.js', 'public/js')
    .js('resources/js/googlemapsamplepage.js', 'public/js')
    .js('resources/js/merged.js', 'public/js')
    .js('resources/js/travelmate.js', 'public/js')
    .css('resources/css/travelmate.css', '/public/css')
    .sass('resources/sass/app.scss', 'public/css')
    .sourceMaps();

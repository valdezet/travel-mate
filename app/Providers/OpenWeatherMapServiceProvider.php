<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Classes\OpenWeatherMap;

class OpenWeatherMapServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     *
     * @return void
     */
    public function register()
    {
        //
        $this->app->bind('myopenweathermap', function($app) {
            return new OpenWeatherMap();
        });
    }

    /**
     * Bootstrap services.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}

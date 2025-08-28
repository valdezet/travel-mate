<?php

use App\Http\Controllers\OpenTripMapController;
use App\Http\Controllers\SamplePagesController;
use App\Http\Controllers\TravelMateController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});

Route::get('/owm', [SamplePagesController::class, 'openweathermap']);
Route::get('/maps', [SamplePagesController::class, 'googlemaps']);
Route::get('/otm', [SamplePagesController::class, 'opentripmap']);
Route::get('/merged', [SamplePagesController::class, 'merged']);

Route::name('app.')->group(function () {
    Route::prefix('app')->group(function () {
        Route::middleware(['auth'])->group(function () {
            Route::get('/', [TravelMateController::class, 'index'])->name('page');
            Route::get('/search-by-city/{city}', [TravelMateController::class, 'searchByCity']);
            Route::get('/weather', [TravelMateController::class, 'oneCallWeather']);
            Route::get('/scan-around', [TravelMateController::class, 'searchAttractions']);
            Route::get('/get-place-details/{xid}', [TravelMateController::class, 'getDetailedPlace']);
            Route::get('/save/{xid}', [TravelMateController::class, 'savePlace']);
            Route::get('/unsave/{xid}', [TravelMateController::class, 'unsavePlace']);
            Route::get('/saved', [TravelMateController::class, 'getSavedPlaces']);
        });
    });
});

Route::prefix('otm')->group(function () {
    Route::get('/nodbplace/{xid}', [OpenTripMapController::class, 'sampleFind']);
});
Auth::routes();

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])
    ->name('home');

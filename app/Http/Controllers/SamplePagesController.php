<?php

namespace App\Http\Controllers;

use App\Classes\OpenWeatherMap;
use App\Facades\OpenWeatherMapFacade;
use Illuminate\Http\Request;
use App\Classes\OpenTripMap;

class SamplePagesController extends Controller
{
    //

    public function openweathermap()
    {
        $data['lat'] = 14.523809621601064;
        $data['lon'] = 121.05675347256872;
        $data['weather_info'] = OpenWeatherMapFacade::oneCall(
            $data['lat'],
            $data['lon']
        );

        return view('pages.openweathermap', $data);
    }

    public function googlemaps()
    {
        return view('pages.googlemapsamplepage');
    }

    public function opentripmap()
    {
        $otm = new OpenTripMap();
        // box that encloses taguig (and some parts of neighboring cities)
        $data['places'] = $otm->getObjectsInBox(
            14.471919260326182,
            121.02995847710324,
            14.558998593254698,
            121.107377757014,
        );

        foreach ($data['places']['features'] as &$feature) {
            $feature['detailed'] = $otm
                ->getPlace($feature['properties']['xid']);
        }
        return view('pages.opentripmap', $data);
    }

    public function merged()
    {
        $otm = new OpenTripMap();
        // latitude and longitude of antipolo
        $data['lat'] = 14.659489;
        $data['lon'] = 121.230700;

        // get the weather on antipolo using owm onecall
        // gets the 7-day weather and current weather
        // as well as alerts when present.
        $data['weather'] = OpenWeatherMapFacade::oneCall(
            $data['lat'],
            $data['lon']
        );
        $data['owm_reverse_geo'] = OpenWeatherMapFacade::reverseGeo(
            $data['lat'],
            $data['lon']
        );
        // get the places 2km around centere of antipolo
        $data['attractions'] = $otm->getObjectsInRadius(
            $data['lat'],
            $data['lon'],
            10000,
            ['limit' => '10']
        );
        // google maps will be rendered on front end.

        return view('pages.merged', $data);
    }
}

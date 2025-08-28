<?php

namespace App\Http\Controllers;

use App\Classes\OpenTripMap;
use App\Classes\OpenTripMapWithDb;
use App\Classes\OpenWeatherMap;
use App\Facades\OpenWeatherMapFacade;
use App\View\Components\Owm\Widget;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/**
 * put everything related to the main app here 
 */
class TravelMateController extends Controller
{
    //

    // loading the page
    public function index()
    {
        return view('pages.travel-mate');
    }

    /**
     * uses openweathermap
     */
    public function searchByCity(Request $request, $query_string)
    {
        if ($request->expectsJson()) {
            $result = OpenWeatherMapFacade::searchByCity($query_string);

            return json_encode($result);
        }
    }

    public function searchAttractions(Request $request)
    {
        if (($lat = $request->query('lat')) && $lon = $request->query('lon')) {
            $otm = new OpenTripMap();
            return json_encode($otm->getObjectsInRadius($lat, $lon, 10000));
        }
    }

    public function getDetailedPlace(Request $request, $xid)
    {
        $data['data'] = OpenTripMapWithDb::getDetailedPlace($xid);
        $data['is_saved'] = OpenTripMapWithDb::isPlaceSavedByUser($xid, Auth::user()->id);
        return json_encode($data);
    }

    public function savePlace(Request $request, $xid)
    {
        $saved = (bool) OpenTripMapWithDb::savePlace($xid, Auth::user()->id);
        return response()->json(['saved' => $saved], $saved ? 200 : 400);
    }

    public function unsavePlace(Request $request, $xid)
    {
        $unsaved = (bool) OpenTripMapWithDb::unsavePlace($xid, Auth::user()->id);
        return response()->json(['unsaved' => $unsaved], $unsaved ? 200 : 400);
    }


    public function oneCallWeather(Request $request)
    {
        if (($lat = $request->query('lat')) && $lon = $request->query('lon')) {
            $weather = OpenWeatherMapFacade::oneCall($lat, $lon);
            $loc = OpenWeatherMapFacade::reverseGeo($lat, $lon);
            $widget = new Widget($loc, $weather);
            return $widget->render()->with($widget->data());
        }
    }

    public function getSavedPlaces(Request $request)
    {
        return response()->json(OpenTripMapWithDb::getSavedPlaces(Auth::user()->id));
    }

    public function oneCallWeatherJSON(Request $request)
    {
        if ($lat = $request->query('lat') && $lon = $request->query('lon')) {
            $weather = OpenWeatherMapFacade::oneCall($lat, $lon);
            return json_encode($weather);
        } else {
            return response()
                ->json(
                    [
                        'message' => 'error in making request: required query strings lat, lon',
                    ],
                    400
                );
        }
    }
}

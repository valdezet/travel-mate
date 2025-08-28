<?php

namespace App\Classes;

use Illuminate\Support\Facades\Http;

class OpenTripMap
{
    private $apiKey;
    private $base_domain = "https://api.opentripmap.com/0.1/en";

    public function __construct()
    {
        $this->apiKey = config('opentripmap.api_key');
    }

    /**
     * @param float $lat_min the westernmost latitude
     * @param float $lat_max the easternmost latitude
     * @param float $lon_min the southernmost longitude
     * @param float $lon_max the northernmost longitude
     * @param optional array $params optional parameter array (check documentation)
     * 
     * @return array the array of objects (geoJSON format by default)
     */
    public function getObjectsInBox(
        float $lat_min,
        float $lon_min,
        float $lat_max,
        float $lon_max,
        array $params = array()
    ) {
        $endpoint = "/places/bbox";
        // filter to show only the most popular results
        $params['rate'] = 3;
        // concatenate the required fields on params
        $params['lon_min'] = $lon_min;
        $params['lat_min'] = $lat_min;
        $params['lon_max'] = $lon_max;
        $params['lat_max'] = $lat_max;

        $response = Http::get(
            $this->base_domain .
                $endpoint .
                $this->buildQueryString($params)
        );
        return $response->ok() ? $response->json() : $response->status();
    }

    /**
     * @param float $lat 
     * @param float $lon
     * @param float $radius Radius to search from the center, in meters
     * @param optional array $params optional parameter array (check documentation)
     */
    public function getObjectsInRadius(
        float $lat,
        float $lon,
        float $radius,
        array $params = []
    ) {
        $endpoint = "/places/radius";
        // filter to show only the most popular results
        $params['rate'] = $params['rate'] ?? 3;
        $params['lat'] = $lat;
        $params['lon'] = $lon;
        $params['radius'] = $radius;
        // concatenate the required fields on params
        $response = Http::get(
            $this->base_domain .
                $endpoint .
                $this->buildQueryString($params)
        );
        // dd($response->json());
        return $response->ok() ? $response->json() : $response->status();
    }

    /**
     * @param string $xid the place ID provided by OpenTripMap
     */
    public function getPlace($xid)
    {
        $endpoint = "/places/xid";
        $response = Http::get(
            $this->base_domain .
                $endpoint .
                "/$xid" .
                $this->buildQueryString([])
        );
        return $response->ok() ? $response->json() : $response->status();
    }

    private function buildQueryString($params)
    {
        // default params
        $params['apikey'] = $this->apiKey;

        $query_string = "?";
        foreach ($params as $key => $val) {
            $query_string .= "$key=$val&";
        }
        return $query_string;
    }
}

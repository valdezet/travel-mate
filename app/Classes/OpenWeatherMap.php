<?php

namespace App\Classes;

use ErrorException;
use Illuminate\Support\Facades\Http;
use Illuminate\Http\Client\Response;

class OpenWeatherMap
{
    private $url = "https://api.openweathermap.org/";
    // query strings ["key"="value"]
    private $args;
    // set the endpoint
    private $endpoint;
    // API key
    private $apiKey;



    public function __construct()
    {
        // set the API key
        $this->apiKey = config('openweathermap.api_key');
        $this->addApiKeyToArguments();
    }

    /*
    |
    | user-facing classes
    | call one of these methods using facade
    |
    */

    /**
     * uses openweathermap onecall api 
     * to get weather information around a map geocode
     */
    public function oneCall($lat, $lon, $unit = "metric")
    {
        $this->setEndpoint('/data/2.5/onecall');
        return $this->setCoordinates($lat, $lon)
            ->setLanguage('en')
            ->setUnit($unit)
            ->sendRequest();
    }

    /**
     * call to the reverse geocoding endpoint
     */
    public function reverseGeo($lat, $lon)
    {
        return $this
            ->setEndpoint('geo/1.0/reverse')
            ->addQueryArgument('lat', $lat)
            ->addQueryArgument('lon', $lon)
            ->sendRequest()[0];
    }

    /**
     * reeturn list of every location that is searched
     */
    public function searchByCity($search)
    {
        return $this
            ->setEndpoint('geo/1.0/direct')
            ->addQueryArgument('q', $search)
            ->sendRequest();
    }



    /*
    |
    | internal functions
    | methods that use method chaining
    | must be private or protected.
    | 
    */

    /**
     * make the request
     * @return array|int  the response array or status code if failed
     */

    private function sendRequest()
    {
        $response = Http::get($this->buildFullURI());
        return $response->ok() ? $response->json() : $response->status();
    }
    /**
     * @param array|string $val
     */
    public function addQueryArgument(string $key, $val): self
    {
        $this->args[$key] = $val;
        return $this;
    }

    private function setEndpoint(string $endpoint): self
    {
        $this->endpoint = $endpoint;
        return $this;
    }

    private function setCoordinates($lat, $lon): self
    {
        $this->addQueryArgument('lat', $lat);
        $this->addQueryArgument('lon', $lon);
        return $this;
    }

    private function setLanguage(string $tag): self
    {
        $this->addQueryArgument('lang', $tag);
        return $this;
    }

    private function setUnit(string $tag): self
    {
        $this->addQueryArgument('units', $tag);
        return $this;
    }

    /*
    |
    | internal functions that do not use method chaining
    |
    */

    /**
     * convert the get queries to actual query string
     */
    private function buildQueryString()
    {
        $first = true;
        $str = "?";
        foreach ($this->args as $key => $val) {
            if ($first) {
                $first = false;
            } else {
                $str .= "&";
            }
            // convert value array into comma separated strings
            if (is_array($val)) {
                $val = implode(',', $val);
            }
            $str .= "$key=$val";
        }
        return $str;
    }
    /** 
     * builds the full link to the api resource
     */
    private function buildFullURI(): string
    {
        return $this->url . $this->endpoint . $this->buildQueryString();
    }

    private function addApiKeyToArguments()
    {
        if ($this->apiKey) {
            $this->addQueryArgument('appid', $this->apiKey);
        } else {
            throw new ErrorException("No API key set for openweathermap");
        }
    }
}

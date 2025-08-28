<?php

namespace App\Http\Controllers;

use App\Classes\OpenTripMap;
use Illuminate\Http\Request;

/**
 * this controller is meant to receive XMLHttp Requests (XHR/AJAX)
 */
class OpenTripMapController extends Controller
{
    //


    /**
     * finds a detailed place right from the API
     */
    public function sampleFind(string $xid)
    {
        $otm = new OpenTripMap();
        return json_encode($otm->getPlace($xid));
    }
}

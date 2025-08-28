<?php

namespace App\Classes;

use App\Classes\OpenTripMap;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class OpenTripMapWithDb
{
    protected static $table = "place_details";
    protected static $intersection = "user_saved_places";
    public function __construct()
    {
    }

    /**
     * 
     */
    public static function getDetailedPlace($xid)
    {
        OpenTripMapWithDb::insertIfNotExists($xid);
        return json_decode(OpenTripMapWithDb::getDetailedJSONFromDB($xid));
    }

    public static function isPlaceSavedByUser($xid, $user_id)
    {
        $to_return = null;
        return DB::table(OpenTripMapWithDb::$intersection)
            ->where('xid', '=', $xid)
            ->where('user_id', '=', $user_id)
            ->exists();
    }

    public static function savePlace($xid, $user_id)
    {
        OpenTripMapWithDb::insertIfNotExists($xid);
        $affected_rows = 0;
        if (User::where('id', '=', $user_id)->exists()) {
            $affected_rows = DB::table(OpenTripMapWithDb::$intersection)
                ->insert([
                    'xid' => $xid,
                    'user_id' => $user_id
                ]);
        }

        return $affected_rows;
    }

    public static function unsavePlace($xid, $user_id)
    {
        $affected_rows = DB::table(OpenTripMapWithDb::$intersection)
            ->where("xid", "=", $xid)
            ->where('user_id', "=", $user_id)
            ->delete();
        return $affected_rows;
    }

    public static function getSavedPlaces($user_id)
    {
        $intersection = OpenTripMapWithDb::$intersection;
        $to_return = DB::table(OpenTripMapWithDb::$table)
            ->whereIn('xid', function ($query) use ($user_id, $intersection) {
                $query->select('xid')
                    ->from($intersection)
                    ->where("$intersection.user_id", '=', $user_id);
            })
            ->get('data');
        return json_decode($to_return);
    }
    public static function insertDetailedPlace($xid)
    {
        $otm = new OpenTripMap();
        $data = json_encode($otm->getPlace($xid));
        OpenTripMapWithDb::createQBInstance()->insert([
            'xid' => $xid,
            'data' => $data
        ]);
    }

    // query builder related methods
    public static function exists($xid)
    {
        return OpenTripMapWithDb::createQBInstance()
            ->where('xid', '=', $xid)
            ->exists();
    }

    protected static function insertIfNotExists($xid): bool
    {
        if (!OpenTripMapWithDb::exists($xid)) {
            OpenTripMapWithDb::insertDetailedPlace($xid);
            return true;
        }
        return false;
    }

    /**
     * @return string|null
     */
    protected static function getDetailedJSONFromDB($xid)
    {
        return OpenTripMapWithDb::createQBInstance()
            ->where('xid', "=", $xid)
            ->first('data')->data;
    }

    protected static function createQBInstance()
    {

        return DB::table(OpenTripMapWithDb::$table);
    }
}

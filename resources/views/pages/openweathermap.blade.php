@extends('layouts.app')

@section('content')
<div class="container">
    <div id="current-weather">
        <h1>Some of the weather information OpenWeatherMap provides</h1>
        <h2>Current Weather</h2>
        <p>Time gathered: 
            {{date(DATE_RFC2822, $weather_info['current']['dt'])}}</p>
        <p>Coordinates: {{$weather_info['lat']}} {{$weather_info['lon']}}</p>
        <table class="table table-sm">
            <tr>
                <th>Temperature</th>
                <td>{{$weather_info['current']['temp']}}&#176;C</td>
            </tr>
            <tr>
                <th>Feels Like</th>
                <td>{{$weather_info['current']['feels_like']}}&#176;C</td>
            </tr>
            <tr>
                <th>Humidity</th>
                <td>{{$weather_info['current']['humidity']}}&#37;</td>
            </tr>
            <tr>
                <th>Wind speed:</th>
                <td>{{$weather_info['current']['wind_speed']}}m/s</td>
            </tr>
        </table>
        @isset($weather_info['alerts'])
        <h3>Alerts</h3>
        @foreach ($weather_info['alerts'] as $alert)
        <h5>{{$alert['event']}}</h5>
        <table class="table table-sm table-borderless">
            <tr>
                <th>From</th>
                <td>{{$alert['sender_name']}}</td>
            </tr>
            <tr>
                <th>Start</th>
                <td>{{date(RFC_2822, $alert['end'])}}</td>
            </tr>
            <tr>
                <th>End</th>
                <td>{{date(RFC_2822, $alert['end'])}}</td>
            </tr>
        </table>
        <p>{{$alert['description']}}</p>
        @endforeach
        @endisset

        <h3>7-day Forecast</h3>
        @foreach ($weather_info['daily'] as $forecast)
        <hr/>
            <div class="my-3">
                <h5>Forecast for {{date("l, F j, Y", $forecast['dt'])}}</h5>
                <p>Sunrise: {{date("H:i:s", $forecast['sunrise'])}}</p>
                <p>Sunset: {{date("H:i:s", $forecast['sunset'])}}</p>
                <p>Humidity: {{$forecast['humidity']}}&#37;</p>
                <p>Wind Speed: {{$forecast['wind_speed']}}</p>
                <p>Chance of Rain: {{$forecast['pop']}}&#37;</p>
                <p>Temperatures: </p>
                <p><small>min - max: {{$forecast['temp']['min']}}&#176;C - {{$forecast['temp']['max']}}&#176;C</small></p>
                <table>
                    <thead class="thead thead-light">
                        <tr>
                            <th>Time of Day</th>
                            <th>Temperature</th>
                            <th>Feels like</th>    
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($forecast['feels_like'] as $key=>$val)
                            <tr>
                                <th>{{$key}}</th>
                                <td>{{$forecast['temp'][$key]}}</td>
                                <td>{{$val}}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endforeach
    </div>
</div>
@endsection
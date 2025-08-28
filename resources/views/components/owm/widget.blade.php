{{-- requirements:
    css: bootstrap, material icons
    
    js: none 
    variables:
    $weather = the OneCall weather results
    $location = the location --}}
<div {{ $attributes->merge(['class' => 'card row']) }}>
    <div class="card-body">
        <div class="row">
            {{-- the main info area --}}
            <div class="col-sm-8">
                <div class="row">
                    {{-- weather icon --}}
                    <div class="col-xs-4">
                        <img src="http://openweathermap.org/img/wn/{{ $weather['current']['weather'][0]['icon'] }}.png"
                            class="img-thumbnail" alt="{{ $weather['current']['weather'][0]['description'] }}"
                            title="{{ $weather['current']['weather'][0]['description'] }}">
                    </div>
                    {{-- city and temperature --}}
                    <div class="col-xs-auto">
                        <h5 class="card-title">{{ $weather['current']['temp'] }}&deg;C</h5>
                        <h6 class="card-subtitle mb-2 text-muted">{{ $location['name'] }}
                            {{ $location['country'] }}
                        </h6>
                    </div>
                </div>
                <p>
                    <small>
                        <span class="material-icons" title="Sunrise">light_mode</span>
                        {{ date('H:i', $weather['current']['sunrise']) }}
                    </small>
                </p>
                <p>
                    <small>
                        <span class="material-icons" title="Sunset ">brightness_low</span>
                        {{ date('H:i', $weather['current']['sunset']) }}
                    </small>
                </p>
            </div>
            {{-- auxiliary weather information --}}
            <div class=" col-sm-auto">
                <p>
                    <span class="material-icons" title="Wind Speed">air</span>
                    <small>{{ $weather['current']['wind_speed'] }}m&#47;s</small>
                </p>
                <p>
                    <span class="material-icons" title="Humidity">water_drop</span>
                    <small>{{ $weather['current']['humidity'] }}&percnt;</small>
                </p>
                <p>
                    <span class="material-icons" title="Heat Index (feels like)">touch_app</span>
                    <small>{{ $weather['current']['feels_like'] }}</small>
                </p>
            </div>
        </div>
        <h5>Forecast</h5>

        <div class="row">
            @php
                // only show 6 forecasts, this will track how many forecasts are shown
                $forecast_iter = 0;
            @endphp
            @foreach ($weather['daily'] as $forecast)
                {{-- skip the forecast for today --}}
                @php
                    // exclude today's forecast
                    if (date('Y-m-d', $forecast['dt']) == date('Y-m-d', $weather['current']['dt'])) {
                        continue;
                    }
                    // make sure only 6 forecasts are shown
                    if ($forecast_iter > 5) {
                        break;
                    } else {
                        $forecast_iter++;
                    }
                @endphp
                <div class="col-xs-2">
                    <h5 title="{{ date('F j, Y', $forecast['dt']) }}">
                        {{ date('D', $forecast['dt']) }}
                    </h5>
                    <img src=" http://openweathermap.org/img/wn/{{ $forecast['weather'][0]['icon'] }}.png"
                        title="{{ $forecast['weather'][0]['description'] }}">
                    <h6 title="temperature during day">{{ $forecast['temp']['day'] }}</h6>
                </div>
            @endforeach
        </div>
    </div>
</div>

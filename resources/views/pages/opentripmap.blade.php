@extends('layouts.app')

@section('content')
    <div class="container">
        <h1>OpenTripMap</h1>
        <p>We used this API to fetch destinations
            and details about destinations
        </p>
        <p>
            We have set parameters to only show the better spots a tourist may
            consider visiting.
        </p>
        <h3>Tourist places within Taguig (and neighboring areas)</h3>
        @foreach ($places['features'] as $place)
            <div class="row">
                <div class="col-md-6">
                    <figure>
                        <img src="{{ $place['detailed']['preview']['source'] }}"
                            alt="{{ $place['properties']['name'] }}" class="figure-img img-fluid" />
                        <figcaption class="figure-caption text-center">
                            {{ $place['properties']['name'] }} <br>
                            from detailed place query
                        </figcaption>
                    </figure>
                </div>
                <div class="col-md-6">
                    <h5>{{ $place['properties']['name'] }}</h5>
                    <h6>Info from the find nearby place endpoint</h6>
                    <table class="table table-sm table-borderless">
                        <tr>
                            <th>&lpar;ID&rpar;</th>
                            <td>{{ $place['properties']['xid'] }}</td>
                        </tr>
                        <tr>
                            <th>Coordinates</th>
                            <td>{{ implode(', ', $place['geometry']['coordinates']) }}</td>
                        </tr>
                        <tr>
                            <th>Categories</th>
                            <td>{{ $place['properties']['kinds'] }}</td>
                        </tr>
                    </table>
                    <h6>Info from the place details endpoint</h6>
                    <table class="table table-sm table-borderless">
                        <tr>
                            <th>Address</th>
                            <td>
                                {{ $place['detailed']['address']['country'] ?? '' }}
                            </td>
                        </tr>
                        @isset($place['detailed']['wikipedia_extracts'])
                            <tr>
                                <th>Information from Wikipedia</th>
                                <td>{{ $place['detailed']['wikipedia_extracts']['text'] }}</td>
                            </tr>
                        @endisset
                    </table>
                </div>
            </div>

        @endforeach

    </div>
@endsection

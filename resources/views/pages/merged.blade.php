@extends('layouts.app')

@section('custom-css')
    <style>
        .vh-88 {
            height: 88vh !important;
        }

        .vh-100 {
            height: 100vh !important;
        }

        .fill-parent-height {
            height: 100%;
        }

    </style>
@endsection
@section('content')
    <div class="container-fluid overflow-hidden">
        <div class="row">
            <div class="col-xl-4 vh-88 overflow-auto">
                <div id="left-panel ">
                    <h3>Merging the APIs</h3>
                    <div id="weather">
                        <x-owm.widget :weather="$weather" :location="$owm_reverse_geo" />
                    </div>
                    <h4>Tourist Attractions 10km from the center of Antipolo</h4>
                    <div id="attractions"></div>
                    <div>
                        <h5>Example Directions from Market! Market! Taguig</h5>
                        <div id="location-panel"></div>
                    </div>
                </div>
            </div>
            <div class="col-xl-8 vh-88 ">
                <div id="map-container" class="fill-parent-height"></div>
            </div>
        </div>
    </div>

    {{-- modals div for putting attraction modals --}}
    <div id="detail-modals"></div>
@endsection

@section('extra-scripts')

    {{-- @json: laravel blade directive to print php array to JSON. --}}
    <script>
        let attractions = @json($attractions['features']);
        console.debug('attractions on blade: ', attractions);

    </script>
    <script src="{{ asset('js/merged.js') }}"></script>
@endsection

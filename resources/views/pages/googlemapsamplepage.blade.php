@extends('layouts.app')

@section('custom-css')
    <style>
        html,
        body,
        main,
        #map-div,
        .row,
        .col-lg-9 {
            height: 88vh !important;
        }

    </style>
@endsection

@section('content')
    <div class="container-fluid">
        <div class="row h-100">
            <div class="col-lg-3">
                <div id="location-picker">
                    <h3>Choose a pair of locations to navigate to:</h3>
                    <p class="form-label">From</p>
                    <select id="from" class="form-control">
                        <option value="Taguig MM">Taguig</option>
                        <option value="Antipolo Cathedral, Dela Paz St, Antipolo, 1870 Rizal">
                            Antipolo Cathedral
                        </option>
                        <option value="Makati, Metro Manila">
                            Makati, Metro Manila
                        </option>
                        <option value="The Minor Basilica and Metropolitan Cathedral of the Immaculate Conception">
                            The Minor Basilica and Metropolitan Cathedral of the Immaculate Conception
                        </option>
                        <option value="Carriedo LRT Station,">Carriedo LRT Station,</option>
                    </select>
                    <p class="form-label">To</p>
                    <select id="destination" class="form-control">
                        <option value="Taguig MM">Taguig</option>
                        <option value="Antipolo Cathedral, Dela Paz St, Antipolo, 1870 Rizal">
                            Antipolo Cathedral
                        </option>
                        <option value="Makati, Metro Manila">
                            Makati, Metro Manila
                        </option>
                        <option value="The Minor Basilica and Metropolitan Cathedral of the Immaculate Conception">
                            The Minor Basilica and Metropolitan Cathedral of the Immaculate Conception
                        </option>
                        <option value="Carriedo LRT Station,">Carriedo LRT Station,</option>
                    </select>
                </div>
                <div id="location-panel">

                </div>
            </div>
            <div class="col-lg-9 h-100">
                <div id="map-div"></div>
            </div>
        </div>
    </div>
@endsection

@section('extra-scripts')
    <script src={{ asset('js/googlemapsamplepage.js') }}></script>
@endsection

@extends('layouts.app')

@section('custom-css')
    <link rel="stylesheet" href="{{ asset('css/travelmate.css') }}">
@endsection

@section('content')
    <div class="container-fluid overflow-hidden row vh-89">
        <div id="left-panel" class=" col-3 fill-y border-right overflow-auto">
            <div class="attractions-panel">
                <div id="search-container p-2">
                    <h6>Search for attractions</h6>
                    <div class="input-group mb-3">
                        <input type="text" class="form-control" placeholder="City, Country code (e.g. Imus, PH)"
                            aria-label="Recipient's username" id="search" title="Country code is optional">
                        <div class="input-group-append">
                            <button class="btn btn-outline-primary" type="button" id="search-button">Search</button>
                        </div>
                    </div>
                    <div class="btn-group" role="pageSelector" aria-label="Basic example">
                        <button type="button" class="btn btn-light" id="search-from-center">
                            <span class="material-icons">
                                search
                            </span>
                            from Center of Map
                        </button>
                        <button type="button" class="btn btn-outline-secondary" id="goto-saved-attractions">
                            <span class="material-icons">
                                bookmark
                            </span>Saved
                        </button>
                    </div>
                </div>
                <div id="weather"></div>
                <div id="attractions"></div>
            </div>

            {{-- these divs are hidden by default, this will be shown via events --}}

            {{-- directions panel --}}
            <div id="directions-panel" class="m-3 d-none">
                <div class="border-button border-dark p-2 mb-1">
                    <button class="btn btn-primary material-icons" id="directions-back">
                        arrow_back_ios
                    </button>
                    <h3>Directions</h3>
                </div>
                <div class="form-group">
                    <label class="form-label" for="from">From</label>
                    <input class="form-control" type="text" name="from" id="directions-from">
                </div>
                {{-- the destination Coordinates --}}
                <input type="hidden" name="from-latitude" id="directions-to-lat">
                <input type="hidden" name="from-longitude" id="directions-to-lon">
                <div class="form-group">
                    <label class="form-label" for="from">From</label>
                    <input class="form-control" type="text" name="from" id="directions-to" readonly>
                </div>
                <div class="button-group">

                    <button class="btn btn-primary" id="directions-route">Get Directions</button>
                    <button class="btn btn-secondary" id="directions-route-from-center">From Center</button>
                </div>
                {{-- the block that directionsrenderer will use --}}
                <div id="directions"></div>
            </div>
            {{-- saved attractions --}}
            <div id="saved-attractions-panel" class="d-none">
                <div class="border-button border-dark p-2 mb-1">
                    <button class="btn btn-primary material-icons" id="saved-attractions-back">
                        arrow_back_ios
                    </button>
                    <h3>Saved Attractions</h3>
                </div>
                <div id="saved-attractions"></div>
            </div>
            {{-- place details --}}
            <div id="place-detail-panel" class="d-none">
                <div class="border-button border-dark p-2 mb-1">
                    <button class="btn btn-primary material-icons" id="place-detail-back">
                        arrow_back_ios
                    </button>
                    <h3>Details</h3>
                </div>
                <div id="place-detail-block">
                </div>
            </div>

        </div>

        <div class="col-9 vh-89">
            <div id="map-container" class="fill-y"></div>
        </div>
    </div>

    {{-- modals --}}
    {{-- openweathermap reverse geo search result format --}}
    <div class="modal" tabindex="-1" id="owm-results-modal">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="owm-results-label">Choose a City</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body" id="owm-results-container">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    </div>
@endsection

@section('extra-scripts')

    <script src="{{ asset('js/travelmate.js') }}"></script>
@endsection

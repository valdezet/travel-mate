/**
 * script for the travel mate page 
 */

import { googleMapsApiKey } from './variables';
import {PanelControl } from './panel_control';
import { renderSearchResults, renderAttraction, renderDetail, getUnsaveIcon, getSaveIcon, renderSavedAttraction } from './travelmate_templates';
const { Loader } = require("@googlemaps/js-api-loader");
let $;

// store in an object for namespacing 
let travelMate = { 
  // google maps objects
  map: null,
  directionsService: null,
  directionsRenderer: null,
  autocomplete: null,
  // maps related variables
  markers: [], 

  // containers
  leftPanel: null,
  mapPanel: null,
  // left panel containers
  attractionsPanel: null,
  directionsPanel: null,
  savedAttractionsPanel: null,
  placeDetailPanel: null,
  // block inside the panels, for housing the contents
  weatherBlock: null,
  attractionsBlock: null, // where we will put the attractions
  directionsBlock: null, // directionsRenderer will use this.
  savedAttractionsBlock: null,
  owmResultsModal: null,
  owmResultsBlock: null,
  placeDetailBlock: null,
  
  // specific elements 
  searchBox: null, // the search textbox
  searchButton: null, // the search button on attractions panel
  searchDirectionsButton: null,
  searchFromCenterButton: null,
  gotoSavedAttractionsButton: null,
  directionsFromInput: null,
  directionsDestinationLatitudeInput: null,
  directionsDestinationLongitudeInput: null,
  directionsDestinationNameInput: null,
  directionsRouteFromMapCenterButton: null,
  
  // back buttons on panels
  directionsBackButton: null, // from directionspanel
  savedAttractionsBackButton: null,
  placeDetailBackButton: null,
  // the "get directions" button will be generated dynamically
  

  // backstack for left panel
  leftPanelControl: null,


  /*
   *============================================================================
   * on load functions
   *============================================================================
   */

  /**
   * declare functions here that will be run on importing this script
   */
  // call this on load
  init: function() {
    // call jquery imported from app.
    $ = window.$;
    console.debug('window on travelmate.js', window);
    console.debug('$:', $);
    // load the divs
    this.getContainers();
    // set the panel controller
    this.leftPanelControl = new PanelControl(this.leftPanel);
    // load the map
    this.loadmap();
    this.tryCenterOnCurrentLocation();
    this.setEventListeners();
  },

  /**
   * function for loading the divs into the variables
   */
   getContainers: function() {
    this.leftPanel = document.getElementById('left-panel');
    this.mapPanel = document.getElementById('map-container');

    /* 
    panels from this point are to be placed as the ONLY child of leftPanel
    every thing else, should be placed as children of the child panel
    */

    // attractions panel
    this.attractionsPanel = document.getElementById('attractions-panel');
    this.attractionsBlock = document.getElementById('attractions');
    this.weatherBlock = document.getElementById('weather');
    this.gotoSavedAttractionsButton = document.getElementById('goto-saved-attractions');
    this.searchButton = document.getElementById('search-button');
    this.owmResultsModal = document.getElementById('owm-results-modal');
    this.owmResultsBlock = document.getElementById('owm-results-container');
    this.searchFromCenterButton = document.getElementById('search-from-center');
    this.searchBox = document.getElementById('search');
    // directions panel
    this.directionsPanel = document.getElementById('directions-panel');
    this.directionsBlock = document.getElementById('directions');
    this.directionsBackButton = document.getElementById('directions-back');
    this.searchDirectionsButton= document.getElementById('directions-route');
    this.directionsFromInput = document.getElementById('directions-from');
    this.directionsDestinationLatitudeInput = document.getElementById('directions-to-lat');
    this.directionsDestinationLongitudeInput = document.getElementById('directions-to-lon');
    this.directionsDestinationNameInput = document.getElementById('directions-to');
    this.directionsRouteFromMapCenterButton = document.getElementById('directions-route-from-center');
    // saved attractions panel
    this.savedAttractionsPanel = document.getElementById('saved-attractions-panel');
    this.savedAttractionsBlock = document.getElementById('saved-attractions');
    this.savedAttractionsBackButton = document.getElementById('saved-attractions-back');
    // place details
    this.placeDetailPanel = document.getElementById('place-detail-panel');
    this.placeDetailBlock = document.getElementById('place-detail-block');
    this.placeDetailBackButton = document.getElementById('place-detail-back');
  },

  /**
   * declare functions here that will be called on the init() method
   */

  

  loadmap: function() { 
    const loader = new Loader({
      apiKey: googleMapsApiKey,
      version: "weekly",
      libraries: ['places']
    });

    loader.load().then(() => {
    // load the map
    this.map = new google.maps.Map(this.mapPanel, {
      center: {lat: 14.659489, lng: 121.230700},
      zoom:15,
    });

    // load the directions services
    this.directionsService = new google.maps.DirectionsService();
    this.directionsRenderer = new google.maps.DirectionsRenderer();


    // set where places autocomplete will work
    this.autocomplete = new google.maps.places.Autocomplete(
      this.directionsFromInput,
      {
        // the fields to accept (only allow to take basic details)
        fields: ['geometry', 'name', 'icon'],
        origin: this.getMapCenter(),
      }
    );
    
    this.setOnMapCenterChangeListener();
  });

  },

  
  tryCenterOnCurrentLocation: function() {
    // won't work on HTTP. needs HTTPS.
    // Try HTML5 geolocation.
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          console.debug('Trying to center on:', pos);
          this.map.setCenter(pos);
        },
        () => {
          console.warn("Failed to center the map based on current location");
        }
      );
    } else {
      // Browser doesn't support Geolocation
      console.warn('Browser does not support geolocation.');
    }
  },

  /**
   * event listeners that will be set on load ( to be called on init() )
   */
  setEventListeners: function() {
    // saved attractions
    this.setSavedAttractionsBackButtonClickHandler();
    this.setSavedAttractionsAttractionClickHandler();
    // attraction search
    this.setSearchFromCenterButtonClickListener();
    this.setSearchEventListener();
    this.setSearchItemClickListener();
    this.setAttractionClickListener();
    this.setSavedAttractionsButtonClickHandler();
    // place detail panel
    this.setPlaceDetailGetDirectionClickListener();
    this.setPlaceDetailPanelBackButtonClickListener();
    this.setPlaceDetailSavePlaceButton();
    this.setPlaceDetailUnsavePlaceButton();
    // directions panel
    this.setDirectionsBackButtonClickListener();
    this.setDirectionsRequestButtonClickListener();
    this.setDirectionsRouteFromCenterButtonClickListener();

    // map related events should be placed on loader.load().then(()=> {...})
  }, 

  /**
   * declare event listener setter functions here
   * note: event listeners that use event delegation 
   * depend on dynamically generated content.
   */

  setSearchFromCenterButtonClickListener: function() {
    $(this.searchFromCenterButton).on('click', (e) => {
      let point = this.getMapCenter(); // google.maps.LatLng object

      let lat = point.lat();
      let long = point.lng();
      this.getWeatherAndRender(lat, long);
      this.scanAndRenderAttractions(lat, long);
      this.centerMapOnPoint(lat, long);
      console.debug('searching from center of map. point acquired:', point);
    });
  },

  setSavedAttractionsButtonClickHandler: function() {
    $(this.gotoSavedAttractionsButton).on('click', (e) => {
      // get user saved items
      $.getJSON(
        '/app/saved',
        (data) => {
          this.renderSavedPlaces(data);
        }
      )
      this.leftPanelControl.switchTo(this.savedAttractionsPanel);
    });
  },
  setSavedAttractionsBackButtonClickHandler: function() {
    $(this.savedAttractionsBackButton).on("click", (e) => {
      this.leftPanelControl.back();
    }); 
  },
  setSavedAttractionsAttractionClickHandler: function() {
    $(this.savedAttractionsBlock).on('click', 'a.saved-attraction-show-detail', (e) => {
      this.getPlaceDetailAndRender(e.currentTarget.dataset.xid);

    });
  },

  setSearchEventListener: function() {
    $(this.searchButton).on('click', (e) =>  {
      $.getJSON(
        `/app/search-by-city/${$(this.searchBox).val()}`,
        (data) => {
          if(data === 400) {
            // invalid search 
            alert('City does not exist. No data returned');
            return;
          }
          console.debug('search returned:', data);
          let $resultsBlock = $(this.owmResultsBlock);
          // clear first
          $resultsBlock.html("");
          // populate with the rendered array of results
          for(let location of data) {

            $($resultsBlock).append(renderSearchResults(location));
          }
          
          $(this.owmResultsModal).modal('show');
        }, 
      ).fail((error) => {
        alert('No data found');
        console.error('error in search:', error);
      });
    });
    console.debug('setSearchEventListener called');
  },


  setSearchItemClickListener: function() {
    $(this.owmResultsBlock).on('click', 'a.stretched-link', (e) => {
      let $link = $(e.currentTarget);
      let lat = $link.attr('data-lat');
      let long = $link.attr('data-lon');
      this.getWeatherAndRender(lat, long);
      this.scanAndRenderAttractions(lat, long);
      this.centerMapOnPoint(lat, long);
    });
  },

  setAttractionClickListener:function() {
    $(this.attractionsBlock).on('click', "a.stretched-link", (e) => {
      let clickedAnchor = e.currentTarget;
      console.debug("attraction clicked: ", clickedAnchor);
      this.getPlaceDetailAndRender(clickedAnchor.dataset.xid);
      });
  },
  setPlaceDetailPanelBackButtonClickListener: function() {
    $(this.placeDetailBackButton).on('click', (e) => {
      this.leftPanelControl.back();
    });
  },

  setPlaceDetailSavePlaceButton: function() {
    let saveButtonClassName = ".save-button";
    $(this.placeDetailBlock).on('click', saveButtonClassName, (e) => {
      this.savePlace(e.currentTarget.dataset.xid);
    });
  },

  setPlaceDetailUnsavePlaceButton: function() {
    let unsaveButtonClassName = ".unsave-button";
    $(this.placeDetailBlock).on('click', unsaveButtonClassName, (e) => {
      this.unsavePlace(e.currentTarget.dataset.xid);
    });
  },

  setPlaceDetailGetDirectionClickListener: function() {
    console.debug('setting event listener for get direction click');
    $(this.placeDetailBlock).on('click', "button.place-get-direction", (e) => {
      // set the fiels on directions panel to fill the destination data.
      let clickedButton = e.currentTarget;
      console.debug("clicked get directions button", clickedButton);
      this.directionsDestinationNameInput.value = clickedButton.dataset.name;
      this.directionsDestinationLatitudeInput.value = clickedButton.dataset.lat;
      this.directionsDestinationLongitudeInput.value = clickedButton.dataset.lon;
      // go to directions panel
      this.leftPanelControl.switchTo(this.directionsPanel);
    });
  },

  setOnMapCenterChangeListener: function() {
    this.map.addListener('center_changed', () => {
      let newCenter = this.getMapCenter();
      let lat = newCenter.lat();
      let lng = newCenter.lng();
      // set autocomplete bias to .1LatLng deegree (~11.1km) from the new center
      this.setAutocompleteOptions({
        origin: newCenter,
        bounds: {
          north:lat+0.1,
          south:lat-0.1,
          east:lng+0.1,
          west:lng-0.1
        }
      });
      console.debug('map center changed!');
    })

    
  },

  setDirectionsBackButtonClickListener: function() {
    $(this.directionsBackButton).on('click', (e) => {
      this.clearDirectionsRendererContainers();
      this.leftPanelControl.back();
    });
  },

  setDirectionsRequestButtonClickListener: function() {
    $(this.searchDirectionsButton).on('click', (e) => {
      // user asked for directions
      let from = this.directionsFromInput.value;
      let destination = new google.maps.LatLng({
        lat: Number(this.directionsDestinationLatitudeInput.value),
        lng: Number(this.directionsDestinationLongitudeInput.value)
      });
      // the name field is just for human-friendly display on read-only textbox
      this.directionsRequest(from, destination);
    });
  },

  setDirectionsRouteFromCenterButtonClickListener: function() {
    $(this.directionsRouteFromMapCenterButton).on('click', (e) => {
      let mapCenter = this.getMapCenter();
      let destination = new google.maps.LatLng({
        lat: Number(this.directionsDestinationLatitudeInput.value),
        lng: Number(this.directionsDestinationLongitudeInput.value)
      });
      this.directionsRequest(mapCenter, destination);
    });
  },

  /**
   * other functions 
   */

  getWeatherAndRender: function(lat, long) {
    $.get(
      `/app/weather?lat=${lat}&lon=${long}`,
      (data) => {
        this.weatherBlock.innerHTML = data;
      }
    )
  },

  scanAndRenderAttractions: function(lat, long) {
    $.getJSON(
      `/app/scan-around?lat=${lat}&lon=${long}`,
      (data) => {
        console.debug('scan-around returned:', data);
        // clear attractions and markers
        this.attractionsBlock.innerHTML = "";
        this.removeAllMarkers();
        for(let feature of data.features) {
          this.attractionsBlock.appendChild(renderAttraction(feature));
          let lat = feature.geometry.coordinates[1];
          let lon = feature.geometry.coordinates[0];
          this.addMarker(feature.name, lat, lon);
        }
      }
    )
  },

  getPlaceDetailAndRender: function(xid) {
    $.getJSON(
      `/app/get-place-details/${xid}`,
      (data) => {
        console.debug("fetched place detail: ", data);
        $(this.placeDetailBlock).html(renderDetail(data.data, data?.is_saved ?? false));
        this.leftPanelControl.switchTo(this.placeDetailPanel);
      }
    );
  },

  centerMapOnPoint: function (lati, long) {
    console.debug("coordinates passed on centerMapOnPoint:", lati, long);
    this.map.setCenter(new google.maps.LatLng({lat:parseFloat(lati),lng:parseFloat(long)}));
  },
  
  addMarker: function(title, lati, long) {
    let newMarker =new google.maps.Marker({
      position: {lat: lati, lng: long},
      title: title
    });
    this.markers.push(newMarker);
    newMarker.setMap(this.map);
  },
  removeAllMarkers: function() {
    while(this.markers.length) {
      let currentMarker = this.markers.pop();
      currentMarker.setMap(null);

    }
  },


  getMapCenter: function() {
    return this.map.getCenter();
  }, 

  
  /**
   * 
   * @param {google.maps.LatLng|string} from the point or string from
   * @param {google.maps.LatLng} to the destination point
   */
  directionsRequest: function(from, to) {
    let directionServiceRequest = {
      origin: from,
      destination: to,
      travelMode: "DRIVING",
    };

    this.directionsService.route(directionServiceRequest, (result, status) => {
      if(status === 'OK') { 
        this.setDirectionsRendererContainers();
        this.directionsRenderer.setDirections(result);
      } else if ( status === "ZERO_RESULTS") {
        alert("No driving routes could be calculated.");
      }
    });

  },

  /**
   * 
   * @param {*} param0 the AutocomplateOptions you want to change 
   */
  setAutocompleteOptions({}) {
    this.autocomplete.setOptions(arguments[0]);
  },

  /**
   * set the block and map that the directionsRenderer will use.
   * 
   * for showing directions
   */
  setDirectionsRendererContainers: function() {
    
    // set the map and panel where directions will be displayed
    this.directionsRenderer.setMap(this.map);
    this.directionsRenderer.setPanel(this.directionsBlock);
  },
  
  /**
   * for hiding the directions on map and directions block
   */
  clearDirectionsRendererContainers: function() {
    this.directionsRenderer.setMap(null);
    this.directionsRenderer.setPanel(null);
  },

  savePlace(xid) {
    $.getJSON(
      `/app/save/${xid}`,
      (response) => {
        if(response.saved === true) {
          let $buttonContainer = $('.save-button-container');
          $buttonContainer.html('');
          $buttonContainer.append(getUnsaveIcon(xid));
        }
      }
    );
  },

  unsavePlace(xid) {
    $.getJSON(
      `/app/unsave/${xid}`,
      (response) => {
        console.debug('unsave response:', response);
        if(response.unsaved === true) {
          let $buttonContainer = $('.save-button-container');
          $buttonContainer.html('');
          $buttonContainer.append(getSaveIcon(xid));
          // removed from saved places list if present
          let $unsavedPlaceEntries = $(this.savedAttractionsBlock)
            .find(`div.saved-attraction[data-xid=${xid}]`);
          if($unsavedPlaceEntries.length === 1) {
            $unsavedPlaceEntries.remove();
          }
        }
      }
    );
  },

  /**
   * 
   * @param {*} data the collection/array of saved places 
   */
  renderSavedPlaces(data) {
    this.savedAttractionsBlock.innerHTML ="";
    for(let place of data) {
      this.savedAttractionsBlock.appendChild(renderSavedAttraction(JSON.parse(place.data)));
    }
  }


  

};

travelMate.init();
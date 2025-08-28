import { Loader } from "@googlemaps/js-api-loader";
import { detailedPlaceModal, placeTemplate } from "./otm_templates";
import { googleMapsApiKey } from "./variables";
let $ = require('jquery');

const merged = {
  /*
   * declare variables here
   * initialize with null, just change somewhere
   */
  map: null, // the google map object
  //  google directions
  directionsService: null,
  directionsRenderer: null,
  // relevant div containers
  mapDiv: null,
  leftPanel: null,
  attractionsPanel: null,
  locationPanel: null,
  placeDetailModalsContainer:null,



  init: function() {
    // set the divs
    this.leftPanel = document.getElementById('left-panel');
    this.attractionsPanel = document.getElementById('attractions');
    this.mapDiv = document.getElementById('map-container');
    this.locationPanel = document.getElementById('location-panel');
    this.placeDetailModalsContainer = document.getElementById('detail-modals');
    const loader = new Loader({
      apiKey: googleMapsApiKey,
      version: "weekly"
    });
    
    loader.load().then(() => {
      // load the map
      this.map = new google.maps.Map(this.mapDiv, {
        center: {lat: 14.659489, lng: 121.230700},
        zoom:15,
      });

      // load the directions services
      this.directionsService = new google.maps.DirectionsService();
      this.directionsRenderer = new google.maps.DirectionsRenderer();

      // set the map and panel where directions will be displayed
      this.directionsRenderer.setMap(this.map);
      this.directionsRenderer.setPanel(this.locationPanel);
    });

    
    this.renderAttractions(attractions);
    this.setLocateOnMapButtonListener();
  },

  /**
   * @param {JSON} attractions the geoJSON collection of attractions 
   */
  renderAttractions: function (attractions) {
    console.debug("attractions on renderAttractions:" , attractions);
    if(this.attractionsPanel === null) {
      console.error('attractions Panel not yet set!');
      return;
    }

    // event to show modal of detailed value about place
    $(this.attractionsPanel).on('click', 'div.card[data-xid]', (e) => {
      console.debug('attraction clicked! div:', e);
      let attractionXid = e.currentTarget.dataset.xid;
      let $attractionModal = window.$(this.placeDetailModalsContainer)
        .find(`div.modal[data-xid=${attractionXid}]`);
      if($attractionModal.length == 0) {
        // 
        console.debug('found attraction modal:', $attractionModal);
        // the detailed info doesn't exists on this page yet, fetch it
        let xhr = new XMLHttpRequest(); 
        xhr.open('GET', `/otm/nodbplace/${attractionXid}`);
        xhr.responseType = "json";
        xhr.onreadystatechange = () => {
          if(xhr.readyState === XMLHttpRequest.DONE) { 
            var stat = xhr.status;
            if(stat === 200) {
              console.debug('fetched place detail:', xhr.response);
              
              let new_modal = detailedPlaceModal(xhr.response);
              this.placeDetailModalsContainer.appendChild(new_modal);
              window.$(new_modal).modal();
            }
          }
        };
        xhr.send();
      } else {
        $attractionModal.modal();
      }
    });
    for(let attraction of attractions) {
      this.attractionsPanel.appendChild(placeTemplate(attraction));
    }
  },

  setLocateOnMapButtonListener: function() {
    // put event listeners on "Locate on Map buttons"
    $(this.placeDetailModalsContainer)
      .on('click', ".btn-locate-on-map", (e)=> {
        let $button = window.$(e.currentTarget);
        console.debug("$button=", $button);
        
        // give directions from point (in this example, from Market! Market!)
        // to the direction
        this.directionCalculationRequest(
          new google.maps.LatLng(14.549097858279032, 121.05582695304507),
          new google.maps.LatLng($button.attr('data-lat'), $button.attr('data-lon'))
        ) ;       
        // close the containing modal
        $button.closest('.modal').modal('hide');
      });
    
  },

  
  /**
   * function to handle the calculation and display of directions
   */
  directionCalculationRequest: function(start, destination) {
    console.debug('direction calculation function called');
    this.directionsService.route(
      {
        origin: start,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC
      },
      (response, status) => {
        console.debug('query sent');
        if(status === "OK") {
          this.directionsRenderer.setDirections(response);
        }
        else {
          console.error('Error calculating distances')
        }
      } 
    );
  }
};

  merged.init();
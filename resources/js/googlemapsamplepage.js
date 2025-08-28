import {googleMapsApiKey} from './variables'; 
import {Loader} from '@googlemaps/js-api-loader'
// enclosed in function for scope
const googlemapsamplepage = function () {
  // the map object
  let map;
  let directionsService;
  let directionsRenderer;
  // the map container
  let mapDiv = document.getElementById('map-div');
  // the container of directions
  let locationPanel = document.getElementById('location-panel');
  // the start and end inputs
  let fromLocationDropdown = document.getElementById('from');
  let destinationDropdown = document.getElementById('destination');
  
  // https://developers.google.com/maps/documentation/javascript/overview#js_api_loader_package
  const loader = new Loader( {
    apiKey:  googleMapsApiKey,
    version: 'weekly'
  });
  // load the map using loader
  loader.load().then(()=> {
    console.debug('load sucessful')
    map = new google.maps.Map(mapDiv, {
      center: {lat: 14.556586, lng: 121.023415},
      zoom:10,
    });
    console.debug('map loaded!');
    // load the directions services
    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer();
    // attach events on dropdown 
    console.debug('attaching events on dropdown')
    console.debug('fromLocationDropdown:', fromLocationDropdown);
    console.debug('destinationDropdown:', destinationDropdown);
    fromLocationDropdown.addEventListener('change', onInputChange);
    destinationDropdown.addEventListener('change', onInputChange);
    // attach the map and panel divs to renderer 
    directionsRenderer.setMap(map);
    directionsRenderer.setPanel(locationPanel);
  });
  
  // attach to dropdowns to trigger a droptown calculation request
  function onInputChange() {
    let start = fromLocationDropdown.value;
    let destination = destinationDropdown.value;
    console.debug('dropdown values changed!');
    console.debug('start:', start);
    console.debug('destination: ', destination);
    directionCalculationRequest(start, destination);
  }
  /**
   * function to handle the calculation and display of directions
   */
  function directionCalculationRequest(start, destination) {
    console.debug('direction calculation function called');
    directionsService.route(
      {
        origin: start,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC
      },
      (response, status) => {
        console.debug('query sent');
        if(status === "OK") {
          directionsRenderer.setDirections(response);
        }
        else {
          console.error('Error calculating distances')
        }
      } 
    );
  }
}();
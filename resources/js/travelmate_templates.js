
/**
 * 
 * renders results from openweathermap reverse geo search by city 
 * @param {} results the object array of results from xhr
 */
export function renderSearchResults(result) {
  return `<div class="card p-5">
  <h6>${result.name}</h6>
  <p>Country: ${result.country}</p>
  <p>Coordinates: ${result.lat}, ${result.lon} </p>
  <a class="stretched-link" data-name=${result.name}
    data-lat="${result.lat}" data-lon="${result.lon}">
    Show Tourist attractions around this point.
  </a>
</div>`;
}

/**
 * renders an HTML entity for general place
 * @param {} place a single GENERAL PLACE INFO geoJSON
 * returned from a place search using OpenTripMap
 */
 export function renderAttraction(place) {
  let rendered = document.createElement('div');
  rendered.dataset.xid = place.properties.xid;
  rendered.classList.add("card", "mt-1" );
  rendered.innerHTML = `
        <div class="card-body">
          <h5 class="card-title text-wrap">${place.properties.name}</h5>
          <h6 class="card-subtitle mb-2 text-muted text-wrap">Categories: ${returnedCategoriesToHumanReadable(place.properties?.kinds) ?? "None"}</h6>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
          <a class="card-link stretched-link text-wrap" data-xid="${place.properties.xid}">Click here to see details</a>
        </div>`;
console.debug('placeTemplate rendered: ', rendered);
return rendered;

}
/**
 * renders an HTML entity for saved general place
 * works almost the same as renderAttraction
 * except that place now has a different structure (same as a detailed place info)
 * @param {} place detailed place info json object
 * returned from a place search using OpenTripMap
 */
export function renderSavedAttraction(place) {
  console.debug("renderSavedAttraction called with place entry:", place);
  let rendered = document.createElement('div');
  rendered.dataset.xid = place.xid;
  rendered.classList.add("card", "mt-1","saved-attraction" );
  rendered.innerHTML = `
        <div class="card-body">
          <h5 class="card-title text-wrap">${place.name}</h5>
          <h6 class="card-subtitle mb-2 text-muted text-wrap">Categories: ${returnedCategoriesToHumanReadable(place?.kinds) ?? "None"}</h6>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
          <a class="card-link stretched-link text-wrap saved-attraction-show-detail" data-xid="${place.xid}">Click here to see details</a>
        </div>`;
console.debug('placeTemplate rendered: ', rendered);
return rendered;

}

/**
 * 
 * @param {Object} place the detailed place object from opentripmap
 * @param {boolean} isSaved 
 * @returns {Element} rendered div.place-detail  element
 */
export function renderDetail(place, isSaved) {
  let rendered = document.createElement('div');
  rendered.classList.add('p-2', 'place-detail');
  rendered.dataset.xid = place.xid;
  // the whole content
  let titleDiv = document.createElement('div');
  let title = document.createElement('h3');
  title.textContent = place.name;
  rendered.appendChild(titleDiv);
  titleDiv.appendChild(title);
  
  // render link from wikipedia, if present
  // renders inside title heading, as an anchor
  if(place?.wikipedia) {
    let wikiLink = document.createElement('a');
    wikiLink.href = place?.wikipedia;
    wikiLink.title="Wikipedia article";
    // make it a globe icon to indicate link
    wikiLink.classList.add('material-icons');
    wikiLink.textContent = "public";
    title.appendChild(wikiLink);
  }

  // render save button
  let saveButtonDiv = document.createElement('div');
  saveButtonDiv.classList.add('float-xs-right', 'save-button-container');
  saveButtonDiv.appendChild(isSaved?getUnsaveIcon(place.xid):getSaveIcon(place.xid));
  titleDiv.appendChild(saveButtonDiv);
  
  // render the rating, if present
  if(place?.rate) {
    let rating = document.createElement('p');
    rating.innerHTML = `${place?.rate}<span class="material-icons">star_rate</span> out of 7`
    rendered.appendChild(rating);
  }
  // render the categories, if present
  if(place?.kinds) {
    let categories = document.createElement('p');
    categories.textContent = returnedCategoriesToHumanReadable(place.kinds);
    rendered.appendChild(categories);
  }

  // render wikipedia info if present
  if(place?.wikipedia_extracts) {
    let extractDiv = document.createElement('div');

    let notice = document.createElement('h6');
    notice.textContent = "Information from Wikipedia";
    extractDiv.appendChild(notice);

    let extracthtml = new DOMParser()
      .parseFromString(place.wikipedia_extracts.html, 'text/html')
      .body.firstChild;
    extractDiv.appendChild(extracthtml);
    rendered.appendChild(extractDiv);
  }

  // render the "See Directions button"
  let directionButton = document.createElement('button');
  directionButton.classList.add('btn', 'btn-outline-secondary', 'place-get-direction');
  directionButton.innerHTML="<span class='material-icons'>directions_car</span>Get Directions";
  directionButton.dataset.xid=place.xid;
  directionButton.dataset.name=place.name;
  directionButton.dataset.lat=place.point.lat;
  directionButton.dataset.lon=place.point.lon;
  rendered.appendChild(directionButton);
  
  console.debug("rendered detail: ", rendered);
  return rendered;
}

/** 
 * icon that shows when unsaved
 * @param {string} xid OpenTripMap XID
 * @returns {Element} the button.save-button[data-xid=xid] element
 */
export function getSaveIcon(xid) {
  let rendered = document.createElement('button');
  rendered.classList.add('btn', 'btn-outline-primary', 'save-button');
  rendered.dataset.xid = xid;
  rendered.innerHTML = "Save<span class='material-icons'>bookmark_border</span>"
  return rendered;
}

/** 
 * icon that shows when unsaved
 * @param {string} xid OpenTripMap XID
 * @returns {Element} the button.unsave-button[data-xid=xid] element
 */
export function getUnsaveIcon(xid) {
  let rendered = document.createElement('button');
  rendered.dataset.xid = xid;
  rendered.classList.add('btn', 'btn-primary', 'unsave-button');
  rendered.dataset.xid = xid;
  rendered.title = "Unsave"
  rendered.innerHTML = "Saved<span class='material-icons'>bookmarkr</span>"
  return rendered;
}

function returnedCategoriesToHumanReadable(kinds) {
  return kinds.replace(/_/g, " ");
}
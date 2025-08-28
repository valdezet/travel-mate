/**
 * renders an HTML entity for general place
 * @param {} placeJSON a single GENERAL PLACE INFO geoJSON
 * returned from a place search using OpenTripMap
 */
export function placeTemplate(place) {
  let rendered = document.createElement('div');
  rendered.dataset.xid = place.properties.xid;
  rendered.classList.add("row", "card");
  rendered.innerHTML = `
    <h5>${place.properties.name}
      <a class="material-icons" href="https://www.wikidata.org/wiki/${place.properties.wikidata}" title="Wikidata entry">
      language
      </a>
    </h5>
    <p>Categories: ${place.properties.kinds}</p>
    <a class="stretched-link" href="#">Click here to see details</a>
`;
console.debug('placeTemplate rendered: ', placeTemplate);
return rendered;

}

/**
 * 
 * requires bootstrap and material icons
 * @param {Object} place the detailed place search results
 */
export function detailedPlaceModal(place) {
  let renderedModal = document.createElement('div');
  renderedModal.classList.add('modal');
  renderedModal.setAttribute('tabindex', '-1');
  renderedModal.setAttribute('role', 'dialog');
  renderedModal.dataset.xid =  place.xid;
  renderedModal.id=`detailed-place-${place.xid}`;
  renderedModal.innerHTML = `
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Place Details</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body ">
        <div class="row">
          <div class="col-lg-4 col-sm-8">
            <figure class="figure detail-img">
              <img class="figure-img img-fluid" src="${place.preview.source}" alt="${place?.preview?.description ?? 'No Image'}">
              <figcaption class="figure-caption">${place?.preview.description ?? ""}</figcaption>
            </figure>
          </div>
          <div class="col-lg-auto col-sm-auto">
            <h3>${place.name} 
              <small>${place.rate}
                <span class="material-icons">
                  star_rate
                </span>
                out of 7 (h = heritage)
                <a href=${place.wikipedia}title="Go to Site" class="material-icons" >link</a>
              </small>
            </h3>
            <p>Categories: ${place?.kinds ?? "None"}</p>
            <p></p>
          </div>
        </div>
        <p>${place?.wikipedia_extracts.text ?? ""}</p>
      </div>
      <div class="modal-footer">
        <button 
          type="button" 
          class="btn btn-primary btn-locate-on-map"
          data-lat="${place.point.lat}"
          data-lon="${place.point.lon}"> 
          Locate on Map
        </button>
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>
    </div>
  </div>`;
  console.debug("rendered detailed place:", renderedModal);
  return renderedModal;

}

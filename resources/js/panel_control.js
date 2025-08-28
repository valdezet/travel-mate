/**
 * @requires jquery already loaded (will be loaded from the window global object)
 * this class only handles the switching of panel view
 * other event handling methods, like populating the new panel, should be done somewhere
 * 
 */
export class PanelControl {
  /**
   * 
   * @param {Element} controllablePanel 
   */
  constructor(controllablePanel) {
    console.debug('$ on PanelControl:');
    this.$panel = jQuery(controllablePanel);
    this.$currentElement =  this.$panel.children().first(); // the current active child panel
    this.backStack = [];
    
    console.debug('Panel Control initialized with panel:', controllablePanel);
  }

  switchTo(newPanel) {
    console.debug(`switching from ${this.$panel} to ${newPanel}`);
    this.backStack.push(this.$currentElement);
    this.toggleVisibility(this.$currentElement);

    this.toggleVisibility(jQuery(newPanel));
    this.$currentElement = jQuery(newPanel);
  }
  
  back() {
    let $toReturn = this.backStack.pop();
    this.toggleVisibility(this.$currentElement);

    console.debug('went back. {from} and {to}:', this.$currentElement, $toReturn);
    this.$currentElement = $toReturn;
    this.toggleVisibility(this.$currentElement);
  }

  toggleVisibility($jQueryElement) { 
     $jQueryElement.toggleClass('d-none');
  }
}
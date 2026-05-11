const tabItems = document.querySelectorAll('.tab-item');
const tabContentItems = document.querySelectorAll('.tab-content-item');

// Select tab content item
function selectItem() {

  removeBorder();
  removeShow();

  this.classList.add('tab-border');

  const tabContentItem =
    document.querySelector(`#${this.id}-content`);

  tabContentItem.classList.add('show');
}

// Remove borders
function removeBorder() {

  tabItems.forEach(item => {
    item.classList.remove('tab-border');
  });

}

// Remove show class
function removeShow() {

  tabContentItems.forEach(item => {
    item.classList.remove('show');
  });

}

// Event Listeners
tabItems.forEach(item => {

  item.addEventListener('click', selectItem);

});
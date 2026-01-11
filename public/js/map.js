
  var map = L.map('map').setView(coordinates.reverse(), 13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
// marker
var marker = L.marker(coordinates).addTo(map);  // longitude, latitude
marker.bindPopup("<b>Welcome </b>").openPopup();
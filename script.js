// script.js

// Initialize Map centered on Europe
const map = L.map('map').setView([48.8476, 10.2981], 4); // Start zoomed out over Europe

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Array to hold Leaflet markers
const markers = {};

// Fetch JSON data and render
fetch('data/esa_agencies.json')
    .then(response => response.json())
    .then(data => {
        const tableBody = document.getElementById('agency-table-body');
        
        // Loop through each agency
        data.forEach((agency, index) => {
            // 1. Create Map Marker
            const marker = L.marker([agency.lat, agency.lng]).addTo(map);
            
            // Format popup content
            const popupContent = `
                <div style="font-family: Arial, sans-serif;">
                    <h3 style="margin: 0 0 5px 0; color: #00325b;">${agency.agency}</h3>
                    <strong style="font-size: 0.9em;">${agency.name}</strong><br>
                    <span style="font-size: 0.85em; color: #555;">
                        ${agency.address}<br>
                        ${agency.city}, ${agency.country}
                    </span>
                </div>
            `;
            marker.bindPopup(popupContent);
            
            // Store marker by a unique ID so the table can trigger it
            markers[index] = marker;

            // 2. Populate Data Table row
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${agency.country}</strong></td>
                <td><span style="background-color: #00325b; color: white; padding: 2px 6px; border-radius: 4px; font-size: 0.85em;">${agency.agency}</span></td>
                <td>${agency.name}</td>
                <td>${agency.city}</td>
                <td>${agency.address}</td>
                <td style="font-family: monospace; color: #555;">${agency.lat.toFixed(4)}, ${agency.lng.toFixed(4)}</td>
            `;
            
            // Add click listener to pan Map when row is clicked
            tr.addEventListener('click', () => {
                map.flyTo([agency.lat, agency.lng], 14, { duration: 1.5 });
                marker.openPopup();
            });

            tableBody.appendChild(tr);
        });
    })
    .catch(error => console.error('Error fetching ESA agencies data:', error));

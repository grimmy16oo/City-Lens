// ------------------- Initialize Map -------------------
var map = L.map('map').setView([23.6850, 90.3563], 7);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '',
    subdomains: ['a', 'b', 'c']
}).addTo(map);

map.attributionControl.setPrefix(false);

// ------------------- Division & Region Data -------------------
const divisionsData = [
    {
        name: "Dhaka",
        coords: [23.8103, 90.4125],
        regions: [
            { name: "Mirpur", coords: [23.8223, 90.3654], popupId: "mirpur-popup" },
            { name: "Gulshan", coords: [23.7925, 90.4078], popupId: "gulshan-popup" },
            { name: "Motijheel", coords: [23.7336, 90.4141], popupId: "motijheel-popup" },
            { name: "Uttara", coords: [23.8759, 90.3795], popupId: "uttara-popup" },
            { name: "Dhanmondi", coords: [23.7461, 90.3733], popupId: "dhanmondi-popup" }
        ]
    },
    {
        name: "Rajshahi",
        coords: [24.3745, 88.6042],
        regions: [
            { name: "Boalia", coords: [24.3745, 88.6042], popupId: "boalia-popup" },
            { name: "Motihar", coords: [24.3720, 88.6165], popupId: "motihar-popup" },
            { name: "Rajpara", coords: [24.3758, 88.5986], popupId: "rajpara-popup" }
        ]
    },
    { name: "Chattogram", coords: [22.3569, 91.7832] },
    { name: "Khulna", coords: [22.8456, 89.5403] },
    { name: "Barishal", coords: [22.7010, 90.3535] },
    { name: "Sylhet", coords: [24.8949, 91.8687] },
    { name: "Rangpur", coords: [25.7439, 89.2752] },
    { name: "Mymensingh", coords: [24.7471, 90.4203] }
];

// ------------------- Helpers -------------------
function getRandomData() {
    return {
        greenery: Math.floor(Math.random() * 80) + 20, // %
        population: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
        aqi: ["Good", "Moderate", "Unhealthy"][Math.floor(Math.random() * 3)]
    };
}

let activeLayers = [];
let control; // layer control

function resetMap() {
    activeLayers.forEach(layer => map.removeLayer(layer));
    if (control) map.removeControl(control);
    map.setView([23.6850, 90.3563], 7);

    // Re-add division markers
    initDivisions();
}

// ------------------- Create Division Markers -------------------
function initDivisions() {
    divisionsData.forEach(division => {
        const marker = L.marker(division.coords).addTo(map)
            .bindTooltip(division.name, { permanent: true, direction: "top" })
            .openTooltip();

        if (division.regions) {
            marker.on("click", function () {
                map.flyTo(division.coords, 12, { duration: 0.6 });
                marker.remove(); // remove division marker

                let greeneryLayer = L.layerGroup();
                let populationLayer = L.layerGroup();
                let airQualityLayer = L.layerGroup();
                activeLayers = [greeneryLayer, populationLayer, airQualityLayer];

                division.regions.forEach(region => {
                    let data = getRandomData();

                    const regionMarker = L.marker(region.coords).addTo(map)
                        .bindTooltip(region.name, { permanent: true, direction: "top" })
                        .on("click", () => {
                            L.popup()
                                .setLatLng(region.coords)
                                .setContent(
                                    `<b>${region.name}</b><br>
                                    🌳 Greenery: ${data.greenery}%<br>
                                    👥 Population: ${data.population}<br>
                                    🌫️ AQI: ${data.aqi}`
                                )
                                .openOn(map);
                        });

                    // Circles
                    L.circleMarker(region.coords, {
                        radius: 5 + data.greenery / 20,
                        color: "green", fillColor: "green", fillOpacity: 0.5
                    }).bindTooltip(`${region.name} - Greenery: ${data.greenery}%`)
                        .addTo(greeneryLayer);

                    L.circleMarker(region.coords, {
                        radius: data.population === "High" ? 15 : data.population === "Medium" ? 10 : 6,
                        color: "red", fillColor: "red", fillOpacity: 0.5
                    }).bindTooltip(`${region.name} - Population: ${data.population}`)
                        .addTo(populationLayer);

                    L.circleMarker(region.coords, {
                        radius: data.aqi === "Good" ? 6 : data.aqi === "Moderate" ? 10 : 14,
                        color: "blue", fillColor: "blue", fillOpacity: 0.5
                    }).bindTooltip(`${region.name} - AQI: ${data.aqi}`)
                        .addTo(airQualityLayer);
                });

                control = L.control.layers(null, {
                    "🌳 Greenery": greeneryLayer,
                    "👥 Population": populationLayer,
                    "🌫️ Air Quality": airQualityLayer
                }, { collapsed: false }).addTo(map);

                greeneryLayer.addTo(map);

                // Add Reset Button
                L.easyButton('fa-home', function () {
                    resetMap();
                }, 'Back to Bangladesh').addTo(map);
            });
        }
    });
}

// Start
initDivisions();

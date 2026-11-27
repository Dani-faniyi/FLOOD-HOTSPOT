const provider = new GeoSearch.OpenStreetMapProvider();

const searchControl = new GeoSearch.GeoSearchControl({
    provider: provider,
    style: "button",
    showMarker: true,
    showPopup: true,
    autoClose: true,
    retainZoomLevel: false,
    searchLabel: "Search for a street or location..."
});

const map = L.map('map').setView([4.80090, 7.00055], 15)

const floodReports = [
    {
        location: 'Isiokpo Street',
        details: 'Poor Drainage system',
        latitude: 4.80297,
        longitude: 7.00347
    },
    {
        location: 'Kaduna Street',
        details: 'Poor drainage System.',
        latitude: 4.79711,
        longitude: 7.00377
    },
    {
        location: 'Okija Street',
        details: 'Siltation and sediment accumulation in drainage restricting water flow',
        latitude: 4.80090,
        longitude: 7.00055
    },
    {
        location: 'Omoku Street',
        details: 'Poor Drainage System/Heavy Down pour',
        latitude: 4.80417,
        longitude: 6.99952
    },
    {
        location: 'Oloibiri Street',
        details: 'Poor Drainage System, Bad Road/small Street width',
        latitude: 4.796149,
        longitude: 6.998763
    },
    {
        location: 'Afam Street',
        details: 'Poor Drainage System/Small Street Width',
        latitude: 4.797097,
        longitude: 7.00107
    },
    {
        location: 'Nndashi Street',
        details: 'Poor Drainage System / Trash blocking the drainage',
        latitude: 4.804329,
        longitude: 7.000501
    },
    {
        location: 'Olu Obasanjo Road (By Energy Matics)',
        details: 'Heavy Rainfall',
        latitude: 4.807661,
        longitude: 7.000013
    },
    {
        location: 'Okoroji Street',
        details: 'Heavy Rainfall / Poor drainage System',
        latitude: 4.802529,
        longitude: 6.998345
    }
]

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
}).addTo(map)

map.addControl(searchControl);

map.fitBounds([
    [4.807661, 7.000013],
    [4.79711, 7.00377]
])

// map.on('click', function (e) {
//     L.popup()
//         .setLatLng(e.latlng)
//         .setContent(e.latlng.toString())
//         .openOn(map)
// })

floodReports.forEach(report => {
    L.marker([report.latitude, report.longitude]).addTo(map).bindPopup(`<h3>${report.location}</h3> <p>${report.details}</p>`)
})

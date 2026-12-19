
// BUS ROUTE DATA (DEMO DATA)

const buses = [
    {
        number: "TN 38 N 1234",
        from: "Coimbatore",
        to: "Chennai",
        stops: ["Coimbatore", "Salem", "Vellore", "Chennai"],
        time: "8:00 AM"
    },
    {
        number: "TN 58 N 5678",
        from: "Madurai",
        to: "Coimbatore",
        stops: ["Madurai", "Dindigul", "Palani", "Coimbatore"],
        time: "9:30 AM"
    },
    {
        number: "TN 01 N 9012",
        from: "Chennai",
        to: "Vellore",
        stops: ["Chennai", "Sriperumbudur", "Vellore"],
        time: "10:00 AM"
    }
];


// SEARCH BUS FUNCTION

function searchBus() {

    // Get user input

    const source = document
        .getElementById("source")
        .value.trim();

    const destination = document
        .getElementById("destination")
        .value.trim();

    const result = document.getElementById("result");


    // Check empty fields

    if (source === "" || destination === "") {

        result.innerHTML =
            "<p>Please enter both starting point and destination.</p>";

        return;
    }


    // Find matching buses

    const matchingBuses = buses.filter(bus => {

        return (
            bus.from.toLowerCase() === source.toLowerCase() &&
            bus.to.toLowerCase() === destination.toLowerCase()
        );

    });


    // Display results

    if (matchingBuses.length > 0) {

        result.innerHTML = "<h3>Available Buses</h3>";

        matchingBuses.forEach(bus => {

            result.innerHTML += `
                <div class="bus-card">

                    <h3>Bus Number: ${bus.number}</h3>

                    <p>From: ${bus.from}</p>

                    <p>To: ${bus.to}</p>

                    <p>Departure: ${bus.time}</p>

                    <p>Stops: ${bus.stops.join(" → ")}</p>

                </div>
            `;
             showRouteMap(matchingBuses[0])

        });

    } else {

        result.innerHTML =
            "<p>No matching demo bus found. Try another route.</p>";

    }

}



// INTERACTIVE BUS ROUTE MAP

let routeMap = null;

function showRouteMap(bus) {

    // Tamil Nadu city coordinates (illustrative)

    const cityCoordinates = {
        "Coimbatore": [11.0168, 76.9558],
        "Salem": [11.6643, 78.1460],
        "Vellore": [12.9165, 79.1325],
        "Chennai": [13.0827, 80.2707],
        "Madurai": [9.9252, 78.1198],
        "Dindigul": [10.3673, 77.9803],
        "Palani": [10.4500, 77.5200],
        "Sriperumbudur": [12.9675, 79.9415]
    };

    const coordinates = bus.stops
        .map(stop => cityCoordinates[stop])
        .filter(location => location !== undefined);

    if (coordinates.length === 0) {
        return;
    }

    // Create map only once

    if (routeMap === null) {

        routeMap = L.map("map");

        L.tileLayer(
    "https://tile.openstreetmap.de/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(routeMap);

    }

    // Remove previous route

    routeMap.eachLayer(function(layer) {

        if (layer instanceof L.Polyline ||
            layer instanceof L.Marker) {

            routeMap.removeLayer(layer);

        }

    });

    // Draw route

    const routeLine = L.polyline(coordinates, {
        color: "blue",
        weight: 5
    }).addTo(routeMap);

    // Add bus stop markers

    bus.stops.forEach(function(stop) {

        const position = cityCoordinates[stop];

        if (position) {

            L.marker(position)
                .addTo(routeMap)
                .bindPopup("Bus Stop: " + stop);

        }

    });

    // Zoom to route

    routeMap.fitBounds(routeLine.getBounds(), {
        padding: [30, 30]
    });

    setTimeout(function() {
        routeMap.invalidateSize();
    }, 100);

}



fetch("buses.json")
  .then(response => response.json())
  .then(buses => {
    console.log("Bus Information:", buses);
  })
  .catch(error => {
    console.log("Error loading bus data:", error);
  });





const newBuses = [
  {
    busNumber: "4A",
    from: "Kattumannarkoil",
    to: "Chidambaram",
    type: "Government",
    time: "06:00 AM"
  },
  {
    busNumber: "4B",
    from: "Kattumannarkoil",
    to: "Chidambaram",
    type: "Government",
    time: "07:00 AM"
  },
  {
    busNumber: "4C",
    from: "Kattumannarkoil",
    to: "Chidambaram",
    type: "Government",
    time: "08:00 AM"
  },
  {
    busNumber: "4D",
    from: "Kattumannarkoil",
    to: "Chidambaram",
    type: "Government",
    time: "09:00 AM"
  },
  {
    busNumber: "Arisakthi",
    from: "Kattumannarkoil",
    to: "Chidambaram",
    type: "Private",
    time: "09:45 AM"
  },
  {
    busNumber: "TMT",
    from: "Kattumannarkoil",
    to: "Chidambaram",
    type: "Private",
    time: "08:45 AM"
  }
];

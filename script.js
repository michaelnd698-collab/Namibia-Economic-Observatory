/* ==========================================
   SEARCH
========================================== */

function searchSite() {

    const input =
        document.getElementById("searchInput");

    if (!input) return;

    const searchText =
        input.value.toLowerCase();

    const sections =
        document.querySelectorAll(".searchable");

    sections.forEach(function(section) {

        const text =
            section.innerText.toLowerCase();

        section.style.display =
            text.includes(searchText)
                ? "block"
                : "none";

    });

}


/* ==========================================
   EXPLORE DATA BUTTON
========================================== */

document.addEventListener("DOMContentLoaded", function() {

    const exploreBtn =
        document.getElementById("exploreBtn");

    const dashboardSection =
        document.getElementById("dashboard-section");

    if (exploreBtn && dashboardSection) {

        exploreBtn.addEventListener("click", function(event) {

            event.preventDefault();

            dashboardSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }

});


/* ==========================================
   CHART.JS
========================================== */


/* ==========================================
   CHART VARIABLES
========================================== */

let inflationChart = null;
let tradeChart = null;


/* ==========================================
   INFLATION CHART
========================================== */

function createInflationChart() {

    const canvas =
        document.getElementById("inflationChart");

    if (!canvas) {
        console.warn("Inflation canvas not found.");
        return;
    }

    /* Destroy previous chart */

    if (inflationChart) {

        inflationChart.destroy();

        inflationChart = null;

    }

    inflationChart = new Chart(canvas, {

        type: "line",

        data: {

         labels: [
               "Jan",
               "Feb",
               "Mar",
               "Apr",
               "May",
               "Jun",
               "Jul",
               "Aug",
               "Sep",
               "Oct",
               "Nov"
            ],

            datasets: [{

                label: "Inflation Rate (%)",

                data: [
                    2.9,
                    2.4,
                    2.1,
                    3.1,
                    4.1,
                    4.4,
                    4.4,
                    5.0,
                    5.4,
                    5.6,
                    6.5
                ],

                borderColor: "#dc2626",

                backgroundColor:
                    "rgba(220, 38, 38, 0.2)",

                fill: true,

                tension: 0.4,

                borderWidth: 3,

                pointRadius: 4,

                pointHoverRadius: 6

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            animation: {

                duration: 700

            },

            plugins: {

                legend: {

                    display: true

                }

            },

            scales: {

                y: {

                    beginAtZero: false

                }

            }

        }

    });

}


/* ==========================================
   TRADE / USD NAD CHART
========================================== */

function createTradeChart() {

    const canvas =
        document.getElementById("tradeChart");

    if (!canvas) {
        console.warn("Trade canvas not found.");
        return;
    }

    /* Destroy previous chart */

    if (tradeChart) {

        tradeChart.destroy();

        tradeChart = null;

    }

    tradeChart = new Chart(canvas, {

        type: "line",

        data: {

          labels: [
               "Jan",
               "Feb",
               "Mar",
               "Apr",
               "May",
               "Jun",
               "Jul",
               "Aug",
               "Sep",
               "Oct",
               "Nov"
             ],

            datasets: [{

               label: "USD/NAD",

               data: [
                   16.39,
                   15.90,
                   16.45,
                   16.48,
                   16.48,
                   16.41,
                   16.22,
                   15.96,
                   16.15,
                   16.32,
                   16.74 
                ],

                borderColor: "#009966",

                backgroundColor:
                    "rgba(0,153,102,0.2)",

                fill: true,

                tension: 0.4,

                borderWidth: 3,

                pointRadius: 4,

                pointHoverRadius: 6

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            animation: {

                duration: 700

            },

            plugins: {

                legend: {

                    display: true

                }

            },

            scales: {

                y: {

                    beginAtZero: false

                }

            }

        }

    });

}


/* ==========================================
   HIDE ALL DASHBOARDS
========================================== */

function hideAllDashboards() {

    const dashboards = [

        "inflationDashboard",
        "costDashboard",
        "housingDashboard",
        "employmentDashboard",
        "tradeDashboard",
        "regionalDashboard"

    ];

    dashboards.forEach(function(id) {

        const dashboard =
            document.getElementById(id);

        if (dashboard) {

            dashboard.style.display = "none";

        }

    });

}


/* ==========================================
   INFLATION DASHBOARD
========================================== */

function showInflationDashboard() {

    hideAllDashboards();

    const dashboard =
        document.getElementById("inflationDashboard");

    if (!dashboard) return;

    dashboard.style.display = "block";

    /*
       Wait until the browser has rendered
       the visible dashboard before creating
       the chart.
    */

    requestAnimationFrame(function() {

        requestAnimationFrame(function() {

            createInflationChart();

        });

    });

}


/* ==========================================
   COST OF LIVING DASHBOARD
========================================== */

function showCostDashboard() {

    hideAllDashboards();

    const dashboard =
        document.getElementById("costDashboard");

    if (!dashboard) return;

    dashboard.style.display = "block";

}

/* ==========================================
   HOUSING DASHBOARD
========================================== */

function showHousingDashboard() {

    hideAllDashboards();

    const dashboard =
        document.getElementById("housingDashboard");

    if (!dashboard) return;

    dashboard.style.display = "block";

}


/* ==========================================
   EMPLOYMENT DASHBOARD
========================================== */

function showEmploymentDashboard() {

    hideAllDashboards();

    const dashboard =
        document.getElementById("employmentDashboard");

    if (!dashboard) return;

    dashboard.style.display = "block";

}


/* ==========================================
   TRADE DASHBOARD
========================================== */

function showTradeDashboard() {

    hideAllDashboards();

    const dashboard =
        document.getElementById("tradeDashboard");

    if (!dashboard) return;

    dashboard.style.display = "block";

    /*
       Create chart only after the
       dashboard becomes visible.
    */

    requestAnimationFrame(function() {

        requestAnimationFrame(function() {

            createTradeChart();

        });

    });

}


/* ==========================================
   REGIONAL DASHBOARD
========================================== */

function showRegionalDashboard() {

    hideAllDashboards();

    const dashboard =
        document.getElementById("regionalDashboard");

    if (!dashboard) return;

    dashboard.style.display = "block";

}


/* ==========================================
   INITIALISE EVERYTHING
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /* ------------------------------
           MAP
        ------------------------------ */

        document
            .querySelectorAll(".region")
            .forEach(function(region) {

                region.addEventListener(
                    "click",
                    function() {

                        selectRegion(
                            this.id
                        );

                    }
                );

            });


        /* ------------------------------
           INITIAL DASHBOARD
        ------------------------------ */

        showInflationDashboard();

    }
);

/* ==========================================
   MANAGEMENT NAVIGATION
========================================== */

function showExecutiveManagement(){

    const board =
        document.getElementById("boardManagement");

    const executive =
        document.getElementById("executiveManagement");

    if(!board || !executive){

        console.error(
            "Management sections not found."
        );

        return;

    }

    board.style.display = "none";

    executive.style.display = "block";

}


function showBoardManagement(){

    const board =
        document.getElementById("boardManagement");

    const executive =
        document.getElementById("executiveManagement");

    if(!board || !executive){

        console.error(
            "Management sections not found."
        );

        return;

    }

    executive.style.display = "none";

    board.style.display = "block";

}

/* ==========================================
   NEO GALLERY
========================================== */

const galleryImages = [
    {
        src: "Nam currency.png",
        alt: "Namibia currency and economic research",
        title: "Namibia Economic Research",
        text: "Economic research, data analysis and initiatives undertaken by the Namibia Economic Observatory."
    },
    {
        src: "Heart of Namibia.png",
        alt: "Namibia Economic Observatory logo",
        title: "Namibia Economic Observatory",
        text: "Building economic knowledge through research, data and regional analysis."
    }
];

let currentGalleryIndex = 0;
let galleryChangeInProgress = false;

function changeGalleryImage(direction) {
    if (galleryChangeInProgress || galleryImages.length === 0) {
        return;
    }

    const imageElement = document.getElementById("galleryImage");
    const titleElement = document.getElementById("galleryTitle");
    const textElement = document.getElementById("galleryText");
    const counterElement = document.getElementById("galleryCounter");

    if (!imageElement || !titleElement || !textElement || !counterElement) {
        console.error("NEO Gallery: One or more HTML elements are missing.");
        return;
    }

    const nextIndex =
        (currentGalleryIndex + direction + galleryImages.length)
        % galleryImages.length;

    const nextImage = galleryImages[nextIndex];

    galleryChangeInProgress = true;

    // Load the next image separately before updating the gallery.
    const preloader = new Image();

    preloader.onload = function () {
        imageElement.src = nextImage.src;
        imageElement.alt = nextImage.alt;

        titleElement.textContent = nextImage.title;
        textElement.textContent = nextImage.text;
        counterElement.textContent =
            `${nextIndex + 1} / ${galleryImages.length}`;

        currentGalleryIndex = nextIndex;
        galleryChangeInProgress = false;
    };

    preloader.onerror = function () {
        console.error(
            "NEO Gallery: Could not load image:",
            nextImage.src
        );

        galleryChangeInProgress = false;
    };

    preloader.src = nextImage.src;
}

function nextGalleryImage() {
    changeGalleryImage(1);
}

function previousGalleryImage() {
    changeGalleryImage(-1);
}

/* ==========================================
   NEO INTERACTIVE NAMIBIA REGIONAL MAP
========================================== */

(() => {
    "use strict";

    const mapContainer = document.getElementById("namibiaMap");

    // Do nothing if this page does not contain the map.
    if (!mapContainer || mapContainer.dataset.initialized === "true") {
        return;
    }

    mapContainer.dataset.initialized = "true";

    const mapStatus = document.getElementById("mapStatus");

    const fields = {
        name: document.getElementById("regionName"),
        capital: document.getElementById("regionCapital"),
        population: document.getElementById("regionPopulation"),
        employment: document.getElementById("regionEmployment"),
        development: document.getElementById("regionDevelopment")
    };

    /*
      The region IDs must match the IDs in your SVG.

      Population, employment, and development figures are
      intentionally left unavailable until verified data
      is added.
    */

    const regions = {
        NACA: {
            name: "Zambezi",
            capital: "Katima Mulilo",
            population: "142,373",
            employment: "4.7%"
        },

        NAER: {
            name: "Erongo",
            capital: "Swakopmund",
            population: "240,206",
            employment: "7.9%"
        },

        NAHA: {
            name: "Hardap",
            capital: "Mariental",
            population: "106,680",
            employment: "3.5%"
        },

        NAKA: {
            name: "Karas",
            capital: "Keetmanshoop",
            population: "109,893",
            employment: "3.6%"
        },

        NAKE: {
            name: "Kavango East",
            capital: "Rundu",
            population: "109,893",
            employment: "7.2%"
        },

        NAKH: {
            name: "Khomas",
            capital: "Windhoek",
            population: "494,605",
            employment: "16.4%"
        },

        NAKU: {
            name: "Kunene",
            capital: "Opuwo",
            population: "120,762",
            employment: "4.0%"
        },

        NAKW: {
            name: "Kavango West",
            capital: "Nkurenkuru",
            population: "123,266",
            employment: "4.1%"
        },

        NAOD: {
            name: "Otjozondjupa",
            capital: "Otjiwarongo",
            population: "220,811",
            employment: "7.3%"
        },

        NAOH: {
            name: "Omaheke",
            capital: "Gobabis",
            population: "102,881",
            employment: "3.4%"
        },

        NAON: {
            name: "Oshana",
            capital: "Oshakati",
            population: "230,801",
            employment: "7.6%"
        },

        NAOS: {
            name: "Omusati",
            capital: "Outapi",
            population: "316,671",
            employment: "10.5%"
        },

        NAOT: {
            name: "Oshikoto",
            capital: "Omuthiya",
            population: "257,302",
            employment: "8.5%"
        },

        NAOW: {
            name: "Ohangwena",
            capital: "Eenhana",
            population: "337,729",
            employment: "11.2%"
        }
    };

    let selectedRegion = null;

    function updateText(element, value) {
        if (element) {
            element.textContent = value;
        }
    }

    function selectRegion(regionId) {
        const region = regions[regionId];

        if (!region) {
            return;
        }

        selectedRegion = regionId;

        // Remove the previous selection.
        mapContainer
            .querySelectorAll("#features path.is-selected")
            .forEach(path => {
                path.classList.remove("is-selected");
                path.setAttribute("aria-pressed", "false");
            });

        // Highlight the selected region.
        const selectedPath = mapContainer.querySelector(
            `#features path[id="${regionId}"]`
        );

        if (selectedPath) {
            selectedPath.classList.add("is-selected");
            selectedPath.setAttribute("aria-pressed", "true");
        }

        // Update the regional information panel.
        updateText(fields.name, region.name);
        updateText(fields.capital, region.capital);
        updateText(fields.population, region.population);
        updateText(fields.employment, region.employment);
        updateText(fields.development, "Data pending");

        updateText(
            mapStatus,
            `${region.name} selected. Regional economic indicators will be displayed when verified data is available.`
        );
    }

    async function loadNamibiaMap() {
        try {
            /*
              Keep "Namibian svg.svg" in the same directory
              as the HTML page containing this map.

              The encoded space (%20) allows the filename
              to be requested correctly in the URL.
            */

            const response = await fetch("./Namibian%20svg.svg");

            if (!response.ok) {
                throw new Error(
                    `The SVG file could not be loaded (HTTP ${response.status}).`
                );
            }

            const svgText = await response.text();

            const parser = new DOMParser();

            const svgDocument = parser.parseFromString(
                svgText,
                "image/svg+xml"
            );

            if (svgDocument.querySelector("parsererror")) {
                throw new Error("The SVG file could not be parsed.");
            }

            const svg = svgDocument.documentElement;

            if (
                svg.namespaceURI !== "http://www.w3.org/2000/svg" ||
                svg.localName !== "svg"
            ) {
                throw new Error("The supplied file is not a valid SVG map.");
            }

            // Ensure that the SVG scales correctly in the webpage.
            svg.setAttribute("viewBox", "0 0 1000 966");
            svg.setAttribute("width", "1000");
            svg.setAttribute("height", "966");
            svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
            svg.removeAttribute("style");

            /*
              Add the map to the page.

              Importing the SVG as a DOM node allows JavaScript
              to access and select its individual region paths.
            */

            const importedSvg = document.importNode(svg, true);

            mapContainer.replaceChildren(importedSvg);

            // Check the expected regions and make them interactive.
            let availableRegions = 0;

            Object.entries(regions).forEach(([regionId, region]) => {
                const path = mapContainer.querySelector(
                    `#features path[id="${regionId}"]`
                );

                if (!path) {
                    console.warn(
                        `The SVG does not contain a path for ${region.name} (${regionId}).`
                    );

                    return;
                }

                availableRegions++;

                path.setAttribute("role", "button");
                path.setAttribute("tabindex", "0");
                path.setAttribute("aria-label", region.name);
                path.setAttribute("aria-pressed", "false");
                path.setAttribute("title", region.name);

                // Mouse and touch interaction.
                path.addEventListener("click", () => {
                    selectRegion(regionId);
                });

                // Keyboard interaction.
                path.addEventListener("keydown", event => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        selectRegion(regionId);
                    }
                });
            });

            if (availableRegions === 0) {
                throw new Error(
                    "No matching regional paths were found in the SVG."
                );
            }

            updateText(
                mapStatus,
                `${availableRegions} of 14 regional shapes found. Select a region to view its profile.`
            );

            // Start with a region selected so the panel is useful.
            selectRegion("NAKH");

        } catch (error) {
            console.error("NEO regional map error:", error);

            mapContainer.innerHTML = `
                <p class="map-loading-message">
                    The regional map could not be loaded.
                    Check the SVG filename, file location,
                    and browser console.
                </p>
            `;

            updateText(
                mapStatus,
                "Map loading failed. Confirm that the SVG file is available at the configured path."
            );
        }
    }

    loadNamibiaMap();
})();

/* =========================================================
   NEO DASHBOARD TITLE TRANSITION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const dashboardHeader = document.querySelector(".dashboard-header");

    if (!dashboardHeader) return;

    const dashboardTitle = dashboardHeader.querySelector("h1, h2");

    if (!dashboardTitle) return;

    function animateDashboardTitle() {

        dashboardTitle.classList.remove("dashboard-title-animate");

        // Restart the animation.
        void dashboardTitle.offsetWidth;

        dashboardTitle.classList.add("dashboard-title-animate");

    }

    // Animate when Previous or Next is clicked.
    dashboardHeader.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button || !dashboardHeader.contains(button)) return;

        if (
            button.textContent.toLowerCase().includes("previous") ||
            button.textContent.toLowerCase().includes("next")
        ) {
            animateDashboardTitle();
        }

    });

});

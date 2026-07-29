"use strict";

/* =====================================================
   1. DAFTAR FILE GEOJSON
===================================================== */

const DATA_FILES = {
    aset:
        "./data/aset_desa_sukamenak.geojson",

    jalan:
        "./data/jalan_desa_sukamenak.geojson",

    batas:
        "./data/batas_desa_sukamenak.geojson",

    semakBelukar:
        "./data/semakbelukar_desa_sukamenak.geojson",

    perkebunan:
        "./data/perkebunan_desa_sukamenak.geojson",

    areaAset:
        "./data/areaaset_desa_sukamenak.geojson",

    pemukiman:
        "./data/pemukiman_desa_sukamenak.geojson",

    hutan:
        "./data/hutan_desa_sukamenak.geojson",

    badanAir:
        "./data/badanair_desa_sukamenak.geojson"
};


/* =====================================================
   2. KOORDINAT AWAL DESA SUKAMENAK
===================================================== */

const koordinatSukamenak = [
    -7.2023194,
    108.0377194
];


/* =====================================================
   3. STATUS PEMUATAN
===================================================== */

const elemenStatus =
    document.getElementById(
        "map-status"
    );


function tampilkanStatus(
    pesan,
    tipe
) {
    elemenStatus.textContent =
        pesan;

    elemenStatus.className =
        "map-status map-status-" +
        tipe;

    if (
        tipe === "success" ||
        tipe === "warning"
    ) {
        window.setTimeout(
            function () {
                elemenStatus.classList.add(
                    "map-status-hidden"
                );
            },
            4500
        );
    }
}


/* =====================================================
   4. MEMBUAT PETA
===================================================== */

const map = L.map(
    "map",
    {
        center:
            koordinatSukamenak,

        zoom: 15,

        zoomControl: true,

        scrollWheelZoom: true,

        preferCanvas: true
    }
);


/* =====================================================
   5. PANE ATAU URUTAN LAYER
===================================================== */

function buatPane(
    nama,
    zIndex,
    pointerEvents = "auto"
) {
    const pane =
        map.createPane(nama);

    pane.style.zIndex =
        String(zIndex);

    pane.style.pointerEvents =
        pointerEvents;
}


buatPane(
    "landusePane",
    350
);

buatPane(
    "boundaryPane",
    520
);

buatPane(
    "roadPane",
    600
);

buatPane(
    "labelsPane",
    640,
    "none"
);

buatPane(
    "assetPane",
    700
);


/* =====================================================
   6. BASEMAP
===================================================== */

const osmStandard =
    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,

            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">' +
                " OpenStreetMap contributors"
        }
    );


const arcgisWorldImagery =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 23,

            attribution:
                "Tiles &copy; Esri, Maxar, " +
                "Earthstar Geographics, " +
                "and the GIS User Community"
        }
    );


const imageryLabelBase =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 23,

            attribution:
                "Tiles &copy; Esri"
        }
    );


const arcgisReferenceLabels =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "Reference/World_Boundaries_and_Places/" +
        "MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 19,

            pane:
                "labelsPane",

            attribution:
                "Labels &copy; Esri"
        }
    );


const arcgisImageryWithLabels =
    L.layerGroup(
        [
            imageryLabelBase,
            arcgisReferenceLabels
        ]
    );


const arcgisWorldStreet =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 19,

            attribution:
                "Tiles &copy; Esri"
        }
    );


const arcgisWorldTopo =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
        {
            maxZoom: 19,

            attribution:
                "Tiles &copy; Esri"
        }
    );


const arcgisLightGray =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "Canvas/World_Light_Gray_Base/" +
        "MapServer/tile/{z}/{y}/{x}",
        {
            maxNativeZoom: 16,

            maxZoom: 20,

            attribution:
                "Tiles &copy; Esri"
        }
    );


const arcgisDarkGray =
    L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/" +
        "Canvas/World_Dark_Gray_Base/" +
        "MapServer/tile/{z}/{y}/{x}",
        {
            maxNativeZoom: 16,

            maxZoom: 20,

            attribution:
                "Tiles &copy; Esri"
        }
    );


/* Basemap default */
let activeBaseLayer =
    arcgisWorldImagery;

activeBaseLayer.addTo(map);


const baseMaps = {
    "ArcGIS World Imagery":
        arcgisWorldImagery,

    "ArcGIS Imagery + Label":
        arcgisImageryWithLabels,

    "ArcGIS World Street Map":
        arcgisWorldStreet,

    "ArcGIS World Topographic":
        arcgisWorldTopo,

    "ArcGIS Light Gray":
        arcgisLightGray,

    "ArcGIS Dark Gray":
        arcgisDarkGray,

    "OpenStreetMap":
        osmStandard
};


/* =====================================================
   7. FUNGSI MENUTUP PANEL
===================================================== */

function tutupSemuaPanel(
    kecuali = null
) {
    document
        .querySelectorAll(
            ".custom-map-control.open, " +
            ".legend-control.open"
        )
        .forEach(
            function (elemen) {
                if (
                    elemen !== kecuali
                ) {
                    elemen.classList.remove(
                        "open"
                    );

                    const tombol =
                        elemen.querySelector(
                            "[aria-expanded]"
                        );

                    if (tombol) {
                        tombol.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }
                }
            }
        );
}


function aktifkanTombolPanel(
    container,
    tombol,
    tombolTutup
) {
    tombol.addEventListener(
        "click",
        function (event) {
            event.preventDefault();
            event.stopPropagation();

            const akanDibuka =
                !container.classList.contains(
                    "open"
                );

            tutupSemuaPanel(
                container
            );

            container.classList.toggle(
                "open",
                akanDibuka
            );

            tombol.setAttribute(
                "aria-expanded",
                String(akanDibuka)
            );
        }
    );


    tombolTutup.addEventListener(
        "click",
        function (event) {
            event.preventDefault();
            event.stopPropagation();

            container.classList.remove(
                "open"
            );

            tombol.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    );
}


/* =====================================================
   8. KONTROL BASE MAP
===================================================== */

function buatKontrolBasemap() {
    const control =
        L.control(
            {
                position:
                    "topright"
            }
        );


    control.onAdd =
        function () {
            const container =
                L.DomUtil.create(
                    "div",
                    "custom-map-control " +
                    "basemap-control"
                );


            container.innerHTML = `
                <button
                    type="button"
                    class="control-toggle"
                    aria-expanded="false"
                >
                    <i class="fa-solid fa-map"></i>

                    <span>Base map</span>

                    <i
                        class="fa-solid fa-chevron-down control-arrow"
                    ></i>
                </button>

                <div class="control-panel">
                    <div class="control-panel-header">
                        <span>Base map</span>

                        <button
                            type="button"
                            class="control-close"
                            aria-label="Tutup pilihan base map"
                        >
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div class="control-options"></div>
                </div>
            `;


            const tombol =
                container.querySelector(
                    ".control-toggle"
                );

            const tombolTutup =
                container.querySelector(
                    ".control-close"
                );

            const daftarPilihan =
                container.querySelector(
                    ".control-options"
                );


            Object.entries(
                baseMaps
            ).forEach(
                function (
                    [nama, layer],
                    index
                ) {
                    const id =
                        "basemap-" +
                        index;

                    const label =
                        document.createElement(
                            "label"
                        );

                    label.className =
                        "control-option";

                    label.innerHTML = `
                        <input
                            type="radio"
                            name="basemap-choice"
                            id="${id}"
                        >

                        <span>
                            ${nama}
                        </span>
                    `;


                    const input =
                        label.querySelector(
                            "input"
                        );

                    input.checked =
                        layer ===
                        activeBaseLayer;


                    input.addEventListener(
                        "change",
                        function () {
                            if (
                                !input.checked
                            ) {
                                return;
                            }

                            if (
                                map.hasLayer(
                                    activeBaseLayer
                                )
                            ) {
                                map.removeLayer(
                                    activeBaseLayer
                                );
                            }

                            activeBaseLayer =
                                layer;

                            activeBaseLayer.addTo(
                                map
                            );
                        }
                    );


                    daftarPilihan.appendChild(
                        label
                    );
                }
            );


            aktifkanTombolPanel(
                container,
                tombol,
                tombolTutup
            );


            L.DomEvent
                .disableClickPropagation(
                    container
                );

            L.DomEvent
                .disableScrollPropagation(
                    container
                );


            return container;
        };


    return control;
}


const basemapControl =
    buatKontrolBasemap();

basemapControl.addTo(map);


/* =====================================================
   9. KONTROL LAYER DATA
===================================================== */

function buatKontrolOverlay() {
    const control =
        L.control(
            {
                position:
                    "topright"
            }
        );

    let daftarPilihan = null;


    control.onAdd =
        function () {
            const container =
                L.DomUtil.create(
                    "div",
                    "custom-map-control " +
                    "overlay-control"
                );


            container.innerHTML = `
                <button
                    type="button"
                    class="control-toggle"
                    aria-expanded="false"
                >
                    <i class="fa-solid fa-layer-group"></i>

                    <span>Layer Data</span>

                    <i
                        class="fa-solid fa-chevron-down control-arrow"
                    ></i>
                </button>

                <div class="control-panel">
                    <div class="control-panel-header">
                        <span>Layer Data</span>

                        <button
                            type="button"
                            class="control-close"
                            aria-label="Tutup daftar layer"
                        >
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div class="control-options"></div>
                </div>
            `;


            const tombol =
                container.querySelector(
                    ".control-toggle"
                );

            const tombolTutup =
                container.querySelector(
                    ".control-close"
                );

            daftarPilihan =
                container.querySelector(
                    ".control-options"
                );


            aktifkanTombolPanel(
                container,
                tombol,
                tombolTutup
            );


            L.DomEvent
                .disableClickPropagation(
                    container
                );

            L.DomEvent
                .disableScrollPropagation(
                    container
                );


            return container;
        };


    control.addOverlay =
        function (
            layer,
            nama,
            aktif = true
        ) {
            if (
                !daftarPilihan
            ) {
                return;
            }

            const label =
                document.createElement(
                    "label"
                );

            label.className =
                "control-option";

            label.innerHTML = `
                <input
                    type="checkbox"
                >

                <span>
                    ${nama}
                </span>
            `;


            const input =
                label.querySelector(
                    "input"
                );

            input.checked =
                aktif;


            if (aktif) {
                layer.addTo(map);
            }


            input.addEventListener(
                "change",
                function () {
                    if (
                        input.checked
                    ) {
                        layer.addTo(
                            map
                        );
                    } else {
                        map.removeLayer(
                            layer
                        );
                    }
                }
            );


            daftarPilihan.appendChild(
                label
            );
        };


    return control;
}


const overlayControl =
    buatKontrolOverlay();

overlayControl.addTo(map);


/* =====================================================
   10. SKALA PETA
===================================================== */

L.control.scale(
    {
        position:
            "bottomleft",

        metric: true,

        imperial: false,

        maxWidth: 160
    }
).addTo(map);


/* =====================================================
   11. DEFINISI CRS UTM 49 SELATAN
===================================================== */

if (
    typeof proj4 !==
    "undefined"
) {
    proj4.defs(
        "EPSG:32749",

        "+proj=utm " +
        "+zone=49 " +
        "+south " +
        "+datum=WGS84 " +
        "+units=m " +
        "+no_defs"
    );
}


/* =====================================================
   12. FUNGSI ATRIBUT
===================================================== */

function escapeHtml(value) {
    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "-";
    }

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}


function normalisasiTeks(value) {
    return String(
        value || ""
    )
        .trim()
        .toLowerCase();
}


function formatNamaField(
    namaField
) {
    return String(
        namaField
    )
        .replace(
            /_/g,
            " "
        )
        .replace(
            /\b\w/g,
            function (huruf) {
                return huruf
                    .toUpperCase();
            }
        );
}


function formatNilai(value) {
    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "-";
    }

    if (
        typeof value ===
        "object"
    ) {
        return JSON.stringify(
            value
        );
    }

    return String(value);
}


function ambilAtribut(
    properties,
    kemungkinanNama
) {
    for (
        const nama
        of kemungkinanNama
    ) {
        if (
            Object.prototype
                .hasOwnProperty
                .call(
                    properties,
                    nama
                ) &&
            properties[nama] !==
                null &&
            properties[nama] !==
                undefined &&
            properties[nama] !==
                ""
        ) {
            return properties[nama];
        }
    }

    return "";
}


function seluruhTeksAtribut(
    properties
) {
    return normalisasiTeks(
        Object.values(
            properties || {}
        )
            .filter(
                function (value) {
                    return (
                        value !== null &&
                        value !== undefined
                    );
                }
            )
            .join(" ")
    );
}


function namaObjek(
    properties,
    namaDefault
) {
    return ambilAtribut(
        properties,
        [
            "Name",
            "NAME",
            "Nama",
            "NAMA",
            "nama",
            "nama_aset",
            "Nama_Aset",
            "KET",
            "Ket",
            "keterangan",
            "jenis",
            "Jenis",
            "kelas",
            "Kelas",
            "Fasilitas"
        ]
    ) || namaDefault;
}


/* =====================================================
   13. POPUP SELURUH ATRIBUT
===================================================== */

function buatPopup(
    properties,
    judulDefault
) {
    const atribut =
        properties || {};

    const judul =
        namaObjek(
            atribut,
            judulDefault
        );


    const baris =
        Object.entries(
            atribut
        )
            .map(
                function (
                    [field, nilai]
                ) {
                    return `
                        <tr>
                            <td class="popup-label">
                                ${escapeHtml(
                                    formatNamaField(
                                        field
                                    )
                                )}
                            </td>

                            <td class="popup-value">
                                ${escapeHtml(
                                    formatNilai(
                                        nilai
                                    )
                                )}
                            </td>
                        </tr>
                    `;
                }
            )
            .join("");


    return `
        <div class="popup-feature">
            <h3 class="popup-feature-title">
                ${escapeHtml(
                    judul
                )}
            </h3>

            <div class="popup-table-wrapper">
                <table class="popup-feature-table">
                    <tbody>
                        ${baris}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}


function pasangPopupDanTooltip(
    feature,
    layer,
    judulDefault
) {
    const properties =
        feature.properties || {};

    const judul =
        namaObjek(
            properties,
            judulDefault
        );


    layer.bindPopup(
        buatPopup(
            properties,
            judulDefault
        ),
        {
            minWidth: 280,
            maxWidth: 460,
            autoPan: true
        }
    );


    layer.bindTooltip(
        escapeHtml(
            judul
        ),
        {
            direction: "top",
            sticky: true,
            opacity: 0.95
        }
    );


    layer.on(
        "click",
        function (event) {
            if (
                event.originalEvent
            ) {
                L.DomEvent
                    .stopPropagation(
                        event.originalEvent
                    );
            }
        }
    );
}


/* =====================================================
   14. KONVERSI KOORDINAT
===================================================== */

function cariKoordinatPertama(
    coordinates
) {
    if (
        !Array.isArray(
            coordinates
        )
    ) {
        return null;
    }

    if (
        coordinates.length >= 2 &&
        typeof coordinates[0] ===
            "number" &&
        typeof coordinates[1] ===
            "number"
    ) {
        return [
            coordinates[0],
            coordinates[1]
        ];
    }

    for (
        const bagian
        of coordinates
    ) {
        const hasil =
            cariKoordinatPertama(
                bagian
            );

        if (hasil) {
            return hasil;
        }
    }

    return null;
}


function dataMenggunakanUTM(
    dataGeoJSON
) {
    const namaCRS =
        normalisasiTeks(
            dataGeoJSON
                .crs
                ?.properties
                ?.name
        );


    if (
        namaCRS.includes(
            "32749"
        )
    ) {
        return true;
    }


    for (
        const feature
        of dataGeoJSON.features
    ) {
        if (
            feature.geometry &&
            feature.geometry
                .coordinates
        ) {
            const koordinat =
                cariKoordinatPertama(
                    feature.geometry
                        .coordinates
                );

            if (
                koordinat &&
                (
                    Math.abs(
                        koordinat[0]
                    ) > 180 ||
                    Math.abs(
                        koordinat[1]
                    ) > 90
                )
            ) {
                return true;
            }
        }
    }

    return false;
}


function transformasiKoordinat(
    coordinates
) {
    if (
        !Array.isArray(
            coordinates
        )
    ) {
        return coordinates;
    }

    if (
        coordinates.length >= 2 &&
        typeof coordinates[0] ===
            "number" &&
        typeof coordinates[1] ===
            "number"
    ) {
        const hasil =
            proj4(
                "EPSG:32749",
                "EPSG:4326",
                [
                    coordinates[0],
                    coordinates[1]
                ]
            );


        return [
            hasil[0],
            hasil[1],
            ...coordinates.slice(2)
        ];
    }


    return coordinates.map(
        transformasiKoordinat
    );
}


function transformasiGeometry(
    geometry
) {
    if (!geometry) {
        return;
    }

    if (
        geometry.type ===
        "GeometryCollection"
    ) {
        geometry.geometries.forEach(
            transformasiGeometry
        );

        return;
    }

    if (
        geometry.coordinates
    ) {
        geometry.coordinates =
            transformasiKoordinat(
                geometry.coordinates
            );
    }
}


function konversiKeWGS84(
    dataGeoJSON
) {
    const hasil =
        JSON.parse(
            JSON.stringify(
                dataGeoJSON
            )
        );


    hasil.features.forEach(
        function (feature) {
            transformasiGeometry(
                feature.geometry
            );
        }
    );


    delete hasil.crs;

    return hasil;
}


/* =====================================================
   15. MEMBACA GEOJSON
===================================================== */

async function bacaGeoJSON(
    url
) {
    if (
        window.location.protocol ===
        "file:"
    ) {
        throw new Error(
            "Website dibuka sebagai file lokal. " +
            "Jalankan index.html menggunakan Live Server."
        );
    }


    const alamat =
        new URL(
            url,
            window.location.href
        );


    const response =
        await fetch(
            alamat.href,
            {
                method: "GET",
                cache: "no-store"
            }
        );


    if (
        !response.ok
    ) {
        throw new Error(
            "HTTP " +
            response.status +
            " — " +
            alamat.pathname
        );
    }


    let data =
        await response.json();


    if (
        data.type !==
            "FeatureCollection" ||
        !Array.isArray(
            data.features
        )
    ) {
        throw new Error(
            "File bukan GeoJSON FeatureCollection: " +
            alamat.pathname
        );
    }


    if (
        dataMenggunakanUTM(
            data
        )
    ) {
        if (
            typeof proj4 ===
            "undefined"
        ) {
            throw new Error(
                "Proj4JS gagal dimuat untuk mengubah data UTM."
            );
        }

        data =
            konversiKeWGS84(
                data
            );
    }


    return data;
}


/* =====================================================
   16. SIMBOL TITIK ASET
===================================================== */

const konfigurasiAset = {
    ibadah: {
        nama:
            "Fasilitas Ibadah",

        ikon:
            "fa-solid fa-mosque",

        className:
            "asset-ibadah"
    },

    kesehatan: {
        nama:
            "Fasilitas Kesehatan",

        ikon:
            "fa-solid fa-house-medical",

        className:
            "asset-kesehatan"
    },

    olahraga: {
        nama:
            "Fasilitas Olahraga",

        ikon:
            "fa-solid fa-person-running",

        className:
            "asset-olahraga"
    },

    pemerintahan: {
        nama:
            "Fasilitas Pemerintahan",

        ikon:
            "fa-solid fa-building-columns",

        className:
            "asset-pemerintahan"
    },

    pendidikan: {
        nama:
            "Fasilitas Pendidikan",

        ikon:
            "fa-solid fa-school",

        className:
            "asset-pendidikan"
    },

    pemakaman: {
        nama:
            "Tempat Pemakaman Umum",

        ikon:
            "fa-solid fa-monument",

        className:
            "asset-pemakaman"
    },

    lainnya: {
        nama:
            "Aset Lainnya",

        ikon:
            "fa-solid fa-location-dot",

        className:
            "asset-lainnya"
    }
};


function kategoriAset(
    properties
) {
    const teks =
        seluruhTeksAtribut(
            properties
        );


    if (
        teks.includes(
            "ibadah"
        ) ||
        teks.includes(
            "masjid"
        ) ||
        teks.includes(
            "mushola"
        ) ||
        teks.includes(
            "musala"
        )
    ) {
        return konfigurasiAset
            .ibadah;
    }


    if (
        teks.includes(
            "kesehatan"
        ) ||
        teks.includes(
            "puskesmas"
        ) ||
        teks.includes(
            "posyandu"
        ) ||
        teks.includes(
            "rumah sakit"
        ) ||
        teks.includes(
            "klinik"
        )
    ) {
        return konfigurasiAset
            .kesehatan;
    }


    if (
        teks.includes(
            "olahraga"
        ) ||
        teks.includes(
            "lapangan"
        ) ||
        teks.includes(
            "stadion"
        )
    ) {
        return konfigurasiAset
            .olahraga;
    }


    if (
        teks.includes(
            "pemerintahan"
        ) ||
        teks.includes(
            "kantor desa"
        ) ||
        teks.includes(
            "kantor pelayanan"
        )
    ) {
        return konfigurasiAset
            .pemerintahan;
    }


    if (
        teks.includes(
            "pendidikan"
        ) ||
        teks.includes(
            "sekolah"
        ) ||
        teks.includes(
            "paud"
        ) ||
        teks.includes(
            "madrasah"
        ) ||
        teks.includes(
            "mts"
        ) ||
        teks.includes(
            "sdn"
        )
    ) {
        return konfigurasiAset
            .pendidikan;
    }


    if (
        teks.includes(
            "pemakaman"
        ) ||
        teks.includes(
            "makam"
        ) ||
        teks.includes(
            "kuburan"
        ) ||
        teks.includes(
            "tpu"
        )
    ) {
        return konfigurasiAset
            .pemakaman;
    }


    return konfigurasiAset
        .lainnya;
}


function buatIkonAset(
    properties
) {
    const kategori =
        kategoriAset(
            properties
        );


    return L.divIcon(
        {
            className:
                "asset-div-icon",

            html: `
                <div
                    class="asset-marker ${kategori.className}"
                    title="${escapeHtml(
                        kategori.nama
                    )}"
                >
                    <i class="${kategori.ikon}"></i>
                </div>
            `,

            iconSize:
                [36, 36],

            iconAnchor:
                [18, 18],

            popupAnchor:
                [0, -18],

            tooltipAnchor:
                [0, -20]
        }
    );
}


/* =====================================================
   17. STYLE JALAN
===================================================== */

function jenisJalan(
    properties
) {
    const teks =
        seluruhTeksAtribut(
            properties
        );


    if (
        teks.includes(
            "setapak"
        )
    ) {
        return "setapak";
    }


    return "lokal";
}


function styleJalan(
    feature
) {
    const jenis =
        jenisJalan(
            feature.properties || {}
        );


    if (
        jenis === "setapak"
    ) {
        return {
            pane:
                "roadPane",

            color:
                "#ff0000",

            weight: 3,

            opacity: 1,

            dashArray:
                "10 7",

            lineCap:
                "butt",

            lineJoin:
                "round"
        };
    }


    return {
        pane:
            "roadPane",

        color:
            "#ff0000",

        weight: 4,

        opacity: 1,

        lineCap:
            "round",

        lineJoin:
            "round"
    };
}


/* =====================================================
   18. STYLE PENGGUNAAN LAHAN
===================================================== */

const styleSemakBelukar = {
    pane:
        "landusePane",

    color:
        "#8a8500",

    weight: 0.9,

    opacity: 1,

    fillColor:
        "#fff77a",

    fillOpacity:
        0.82
};


const stylePerkebunan = {
    pane:
        "landusePane",

    color:
        "#087500",

    weight: 0.9,

    opacity: 1,

    fillColor:
        "#22f20d",

    fillOpacity:
        0.82
};


const styleAreaAset = {
    pane:
        "landusePane",

    color:
        "#b08000",

    weight: 1,

    opacity: 1,

    fillColor:
        "#ffd447",

    fillOpacity:
        0.88
};


const stylePemukiman = {
    pane:
        "landusePane",

    color:
        "#bd4e00",

    weight: 0.9,

    opacity: 1,

    fillColor:
        "#ff8800",

    fillOpacity:
        0.88
};


const styleHutan = {
    pane:
        "landusePane",

    color:
        "#285900",

    weight: 0.9,

    opacity: 1,

    fillColor:
        "#3d8f00",

    fillOpacity:
        0.88
};


const styleBadanAir = {
    pane:
        "landusePane",

    color:
        "#007b91",

    weight: 1,

    opacity: 1,

    fillColor:
        "#28bcd1",

    fillOpacity:
        0.9
};


/* =====================================================
   19. STYLE BATAS DESA
===================================================== */

const styleBatasDesa = {
    pane:
        "boundaryPane",

    color:
        "#ff0000",

    weight: 4,

    opacity: 1,

    dashArray:
        "14 8",

    lineCap:
        "butt",

    lineJoin:
        "round",

    fillColor:
        "transparent",

    fillOpacity: 0
};


/* =====================================================
   20. MEMUAT TITIK ASET
===================================================== */

async function muatTitikAset() {
    const data =
        await bacaGeoJSON(
            DATA_FILES.aset
        );


    const layer =
        L.geoJSON(
            data,
            {
                pane:
                    "assetPane",

                pointToLayer:
                    function (
                        feature,
                        latlng
                    ) {
                        return L.marker(
                            latlng,
                            {
                                pane:
                                    "assetPane",

                                icon:
                                    buatIkonAset(
                                        feature
                                            .properties ||
                                        {}
                                    ),

                                keyboard:
                                    true,

                                bubblingMouseEvents:
                                    false
                            }
                        );
                    },

                onEachFeature:
                    function (
                        feature,
                        featureLayer
                    ) {
                        pasangPopupDanTooltip(
                            feature,
                            featureLayer,
                            "Aset Desa"
                        );
                    }
            }
        );


    overlayControl.addOverlay(
        layer,
        "Titik Aset Desa",
        true
    );


    return layer;
}


/* =====================================================
   21. MEMUAT JALAN
===================================================== */

async function muatJalan() {
    const data =
        await bacaGeoJSON(
            DATA_FILES.jalan
        );


    const layer =
        L.geoJSON(
            data,
            {
                style:
                    styleJalan,

                onEachFeature:
                    function (
                        feature,
                        featureLayer
                    ) {
                        pasangPopupDanTooltip(
                            feature,
                            featureLayer,
                            "Jaringan Jalan"
                        );


                        featureLayer.on(
                            {
                                mouseover:
                                    function (
                                        event
                                    ) {
                                        event.target
                                            .setStyle(
                                                {
                                                    weight:
                                                        jenisJalan(
                                                            feature
                                                                .properties ||
                                                            {}
                                                        ) ===
                                                        "setapak"
                                                            ? 5
                                                            : 6
                                                }
                                            );

                                        event.target
                                            .bringToFront();
                                    },

                                mouseout:
                                    function (
                                        event
                                    ) {
                                        layer.resetStyle(
                                            event.target
                                        );
                                    }
                            }
                        );
                    }
            }
        );


    overlayControl.addOverlay(
        layer,
        "Jaringan Jalan",
        true
    );


    return layer;
}


/* =====================================================
   22. MEMUAT POLIGON
===================================================== */

async function muatPoligon(
    url,
    namaLayer,
    styleLayer
) {
    const data =
        await bacaGeoJSON(
            url
        );


    const layer =
        L.geoJSON(
            data,
            {
                style:
                    styleLayer,

                onEachFeature:
                    function (
                        feature,
                        featureLayer
                    ) {
                        pasangPopupDanTooltip(
                            feature,
                            featureLayer,
                            namaLayer
                        );


                        featureLayer.on(
                            {
                                mouseover:
                                    function (
                                        event
                                    ) {
                                        event.target
                                            .setStyle(
                                                {
                                                    weight:
                                                        Math.max(
                                                            2,
                                                            Number(
                                                                styleLayer
                                                                    .weight ||
                                                                1
                                                            ) +
                                                            1
                                                        ),

                                                    fillOpacity:
                                                        Math.min(
                                                            1,
                                                            Number(
                                                                styleLayer
                                                                    .fillOpacity ||
                                                                0.8
                                                            ) +
                                                            0.1
                                                        )
                                                }
                                            );
                                    },

                                mouseout:
                                    function (
                                        event
                                    ) {
                                        layer.resetStyle(
                                            event.target
                                        );
                                    }
                            }
                        );
                    }
            }
        );


    overlayControl.addOverlay(
        layer,
        namaLayer,
        true
    );


    return layer;
}


/* =====================================================
   23. MEMUAT BATAS DESA
===================================================== */

async function muatBatasDesa() {
    const data =
        await bacaGeoJSON(
            DATA_FILES.batas
        );


    const layer =
        L.geoJSON(
            data,
            {
                style:
                    styleBatasDesa,

                onEachFeature:
                    function (
                        feature,
                        featureLayer
                    ) {
                        pasangPopupDanTooltip(
                            feature,
                            featureLayer,
                            "Batas Desa Sukamenak"
                        );
                    }
            }
        );


    overlayControl.addOverlay(
        layer,
        "Batas Desa",
        true
    );


    return layer;
}


/* =====================================================
   24. LEGENDA INTERAKTIF
===================================================== */

function buatKontrolLegenda() {
    const control =
        L.control(
            {
                position:
                    "topleft"
            }
        );


    control.onAdd =
        function () {
            const container =
                L.DomUtil.create(
                    "div",
                    "legend-control"
                );


            container.innerHTML = `
                <button
                    type="button"
                    class="legend-toggle"
                    aria-expanded="false"
                >
                    <i class="fa-solid fa-list"></i>

                    <span>Legenda Peta</span>

                    <i
                        class="fa-solid fa-chevron-down legend-arrow"
                    ></i>
                </button>


                <div class="legend-panel">
                    <div class="legend-header">
                        <span>Legenda Peta</span>

                        <button
                            type="button"
                            class="legend-close"
                            aria-label="Tutup legenda"
                        >
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>


                    <div class="legend-content">

                        <section class="legend-section">
                            <div class="legend-section-title">
                                Titik Aset Desa
                            </div>

                            <div class="legend-item">
                                <span class="legend-icon asset-ibadah">
                                    <i class="fa-solid fa-mosque"></i>
                                </span>

                                <span>Fasilitas Ibadah</span>
                            </div>

                            <div class="legend-item">
                                <span class="legend-icon asset-kesehatan">
                                    <i class="fa-solid fa-house-medical"></i>
                                </span>

                                <span>Fasilitas Kesehatan</span>
                            </div>

                            <div class="legend-item">
                                <span class="legend-icon asset-olahraga">
                                    <i class="fa-solid fa-person-running"></i>
                                </span>

                                <span>Fasilitas Olahraga</span>
                            </div>

                            <div class="legend-item">
                                <span class="legend-icon asset-pemerintahan">
                                    <i class="fa-solid fa-building-columns"></i>
                                </span>

                                <span>Fasilitas Pemerintahan</span>
                            </div>

                            <div class="legend-item">
                                <span class="legend-icon asset-pendidikan">
                                    <i class="fa-solid fa-school"></i>
                                </span>

                                <span>Fasilitas Pendidikan</span>
                            </div>

                            <div class="legend-item">
                                <span class="legend-icon asset-pemakaman">
                                    <i class="fa-solid fa-monument"></i>
                                </span>

                                <span>Tempat Pemakaman Umum</span>
                            </div>
                        </section>


                        <section class="legend-section">
                            <div class="legend-section-title">
                                Jaringan Jalan
                            </div>

                            <div class="legend-item">
                                <span class="legend-line"></span>

                                <span>Jalan Lokal</span>
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-line legend-line-dashed"
                                ></span>

                                <span>Jalan Setapak</span>
                            </div>
                        </section>


                        <section class="legend-section">
                            <div class="legend-section-title">
                                Penggunaan Lahan
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-box"
                                    style="background:#fff77a;"
                                ></span>

                                <span>Semak Belukar</span>
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-box"
                                    style="background:#22f20d;"
                                ></span>

                                <span>Perkebunan</span>
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-box"
                                    style="background:#ffd447;"
                                ></span>

                                <span>Area Aset Desa</span>
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-box"
                                    style="background:#ff8800;"
                                ></span>

                                <span>Pemukiman</span>
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-box"
                                    style="background:#3d8f00;"
                                ></span>

                                <span>Hutan</span>
                            </div>

                            <div class="legend-item">
                                <span
                                    class="legend-box"
                                    style="background:#28bcd1;"
                                ></span>

                                <span>Badan Air</span>
                            </div>
                        </section>


                        <section class="legend-section">
                            <div class="legend-section-title">
                                Administrasi
                            </div>

                            <div class="legend-item">
                                <span class="legend-boundary"></span>

                                <span>Batas Desa</span>
                            </div>
                        </section>

                    </div>
                </div>
            `;


            const tombol =
                container.querySelector(
                    ".legend-toggle"
                );

            const tombolTutup =
                container.querySelector(
                    ".legend-close"
                );


            aktifkanTombolPanel(
                container,
                tombol,
                tombolTutup
            );


            L.DomEvent
                .disableClickPropagation(
                    container
                );

            L.DomEvent
                .disableScrollPropagation(
                    container
                );


            return container;
        };


    return control;
}


const legendaControl =
    buatKontrolLegenda();

legendaControl.addTo(map);


/* =====================================================
   25. MEMUAT SELURUH DATA
===================================================== */

async function muatSeluruhData() {
    tampilkanStatus(
        "Memuat seluruh data spasial...",
        "loading"
    );


    const daftarLayer = [
        {
            nama:
                "Titik Aset Desa",

            proses:
                muatTitikAset
        },

        {
            nama:
                "Jaringan Jalan",

            proses:
                muatJalan
        },

        {
            nama:
                "Semak Belukar",

            proses:
                function () {
                    return muatPoligon(
                        DATA_FILES
                            .semakBelukar,

                        "Semak Belukar",

                        styleSemakBelukar
                    );
                }
        },

        {
            nama:
                "Perkebunan",

            proses:
                function () {
                    return muatPoligon(
                        DATA_FILES
                            .perkebunan,

                        "Perkebunan",

                        stylePerkebunan
                    );
                }
        },

        {
            nama:
                "Area Aset Desa",

            proses:
                function () {
                    return muatPoligon(
                        DATA_FILES
                            .areaAset,

                        "Area Aset Desa",

                        styleAreaAset
                    );
                }
        },

        {
            nama:
                "Pemukiman",

            proses:
                function () {
                    return muatPoligon(
                        DATA_FILES
                            .pemukiman,

                        "Pemukiman",

                        stylePemukiman
                    );
                }
        },

        {
            nama:
                "Hutan",

            proses:
                function () {
                    return muatPoligon(
                        DATA_FILES
                            .hutan,

                        "Hutan",

                        styleHutan
                    );
                }
        },

        {
            nama:
                "Badan Air",

            proses:
                function () {
                    return muatPoligon(
                        DATA_FILES
                            .badanAir,

                        "Badan Air",

                        styleBadanAir
                    );
                }
        },

        {
            nama:
                "Batas Desa",

            proses:
                muatBatasDesa
        }
    ];


    const boundsGabungan =
        L.latLngBounds();


    let jumlahBerhasil = 0;

    const daftarGagal = [];


    for (
        let index = 0;
        index < daftarLayer.length;
        index += 1
    ) {
        const item =
            daftarLayer[index];


        tampilkanStatus(
            "Memuat " +
            (index + 1) +
            " dari " +
            daftarLayer.length +
            ": " +
            item.nama,
            "loading"
        );


        try {
            const layer =
                await item.proses();


            jumlahBerhasil += 1;


            if (
                layer &&
                typeof layer.getBounds ===
                    "function"
            ) {
                const bounds =
                    layer.getBounds();


                if (
                    bounds.isValid()
                ) {
                    boundsGabungan.extend(
                        bounds
                    );
                }
            }
        } catch (error) {
            daftarGagal.push(
                item.nama
            );


            console.error(
                "Gagal memuat " +
                item.nama +
                ":",
                error
            );
        }
    }


    if (
        boundsGabungan.isValid()
    ) {
        map.fitBounds(
            boundsGabungan,
            {
                padding:
                    [35, 35],

                maxZoom: 17
            }
        );
    }


    if (
        jumlahBerhasil === 0
    ) {
        tampilkanStatus(
            "Seluruh layer gagal dimuat. " +
            "Periksa nama file, CRS, dan Live Server.",
            "error"
        );

        return;
    }


    if (
        daftarGagal.length > 0
    ) {
        tampilkanStatus(
            jumlahBerhasil +
            " layer berhasil dimuat. Gagal: " +
            daftarGagal.join(", "),
            "warning"
        );

        return;
    }


    tampilkanStatus(
        "Seluruh " +
        jumlahBerhasil +
        " layer berhasil ditampilkan.",
        "success"
    );
}


/* =====================================================
   26. KOORDINAT SAAT PETA DIKLIK
===================================================== */

map.on(
    "click",
    function (event) {
        tutupSemuaPanel();


        const latitude =
            event.latlng.lat
                .toFixed(6);

        const longitude =
            event.latlng.lng
                .toFixed(6);


        L.popup()
            .setLatLng(
                event.latlng
            )
            .setContent(`
                <div class="popup-koordinat">
                    <strong>
                        Koordinat lokasi
                    </strong>

                    <table>
                        <tr>
                            <td>Latitude</td>

                            <td>
                                : ${latitude}
                            </td>
                        </tr>

                        <tr>
                            <td>Longitude</td>

                            <td>
                                : ${longitude}
                            </td>
                        </tr>
                    </table>
                </div>
            `)
            .openOn(map);
    }
);


/* =====================================================
   27. MENJALANKAN WEBGIS
===================================================== */

muatSeluruhData();
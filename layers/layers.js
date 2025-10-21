var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'เศษฝรั่ง',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> เศษฝรั่ง'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'เศษฝรั่ง ืื',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> เศษฝรั่ง ืื'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1,lyr__2];
lyr__1.set('fieldAliases', {'country_code': 'country_code', 'latitude': 'latitude', 'longitude': 'longitude', 'country': 'country', 'usa_state_code': 'usa_state_code', 'usa_state_latitude': 'usa_state_latitude', 'usa_state_longitude': 'usa_state_longitude', 'usa_state': 'usa_state', });
lyr__2.set('fieldAliases', {'country_code': 'country_code', 'latitude': 'latitude', 'longitude': 'longitude', 'country': 'country', 'usa_state_code': 'usa_state_code', 'usa_state_latitude': 'usa_state_latitude', 'usa_state_longitude': 'usa_state_longitude', 'usa_state': 'usa_state', });
lyr__1.set('fieldImages', {'country_code': '', 'latitude': '', 'longitude': '', 'country': '', 'usa_state_code': '', 'usa_state_latitude': '', 'usa_state_longitude': '', 'usa_state': '', });
lyr__2.set('fieldImages', {'country_code': '', 'latitude': '', 'longitude': '', 'country': '', 'usa_state_code': '', 'usa_state_latitude': '', 'usa_state_longitude': '', 'usa_state': '', });
lyr__1.set('fieldLabels', {'country_code': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'country': 'no label', 'usa_state_code': 'no label', 'usa_state_latitude': 'no label', 'usa_state_longitude': 'no label', 'usa_state': 'no label', });
lyr__2.set('fieldLabels', {'country_code': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'country': 'no label', 'usa_state_code': 'no label', 'usa_state_latitude': 'no label', 'usa_state_longitude': 'no label', 'usa_state': 'no label', });
lyr__2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });
var format_Especies_2 = new ol.format.GeoJSON();
var features_Especies_2 = format_Especies_2.readFeatures(json_Especies_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Especies_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Especies_2.addFeatures(features_Especies_2);
var lyr_Especies_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Especies_2, 
                style: style_Especies_2,
                popuplayertitle: 'Especies',
                interactive: true,
    title: 'Especies<br />\
    <img src="styles/legend/Especies_2_0.png" /> Tabaquillo<br />\
    <img src="styles/legend/Especies_2_1.png" /> Sen De Campo<br />\
    <img src="styles/legend/Especies_2_2.png" /> Molle De Beber<br />\
    <img src="styles/legend/Especies_2_3.png" /> Manzano De Campo<br />\
    <img src="styles/legend/Especies_2_4.png" /> Espinillo<br />\
    <img src="styles/legend/Especies_2_5.png" /> CinaCina<br />\
    <img src="styles/legend/Especies_2_6.png" /> Algarrobo<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_GoogleMaps_1.setVisible(false);lyr_Especies_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_GoogleMaps_1,lyr_Especies_2];
lyr_Especies_2.set('fieldAliases', {'fid': 'fid', 'Grupo': 'Grupo', 'Especie': 'Especie', 'Latitud': 'Latitud', 'Longuitud': 'Longuitud', 'Nombre': 'Nombre', 'Descripcion': 'Descripcion', 'Imagen': 'Imagen', 'Foto_HTML': 'Imagen', });
lyr_Especies_2.set('fieldImages', {'fid': 'Hidden', 'Grupo': 'TextEdit', 'Especie': 'TextEdit', 'Latitud': 'Hidden', 'Longuitud': 'Hidden', 'Nombre': 'TextEdit', 'Descripcion': 'TextEdit', 'Imagen': 'Hidden', 'Foto_HTML': 'TextEdit', });
lyr_Especies_2.set('fieldLabels', {'Grupo': 'inline label - always visible', 'Especie': 'header label - always visible', 'Nombre': 'inline label - always visible', 'Descripcion': 'inline label - always visible', 'Foto_HTML': 'header label - always visible', });
lyr_Especies_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
var wms_layers = [];

var format_king_snoco_tracts_2285_0 = new ol.format.GeoJSON();
var features_king_snoco_tracts_2285_0 = format_king_snoco_tracts_2285_0.readFeatures(json_king_snoco_tracts_2285_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_king_snoco_tracts_2285_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_king_snoco_tracts_2285_0.addFeatures(features_king_snoco_tracts_2285_0);
var lyr_king_snoco_tracts_2285_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_king_snoco_tracts_2285_0, 
                style: style_king_snoco_tracts_2285_0,
                popuplayertitle: 'king_snoco_tracts_2285',
                interactive: true,
                title: '<img src="styles/legend/king_snoco_tracts_2285_0.png" /> king_snoco_tracts_2285'
            });
var format_king_snoco_tract_flood_intersect_1 = new ol.format.GeoJSON();
var features_king_snoco_tract_flood_intersect_1 = format_king_snoco_tract_flood_intersect_1.readFeatures(json_king_snoco_tract_flood_intersect_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_king_snoco_tract_flood_intersect_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_king_snoco_tract_flood_intersect_1.addFeatures(features_king_snoco_tract_flood_intersect_1);
var lyr_king_snoco_tract_flood_intersect_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_king_snoco_tract_flood_intersect_1, 
                style: style_king_snoco_tract_flood_intersect_1,
                popuplayertitle: 'king_snoco_tract_flood_intersect',
                interactive: true,
    title: 'king_snoco_tract_flood_intersect<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_0.png" /> 1_Coastal_High_Risk<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_1.png" /> 2_High_Risk_SFHA<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_2.png" /> 3_Moderate_Risk_500yr<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_3.png" /> 4_Minimal_Risk<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_4.png" /> 5_Undetermined<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_5.png" /> 6_Other_Open_Water<br />\
    <img src="styles/legend/king_snoco_tract_flood_intersect_1_6.png" /> <br />' });

lyr_king_snoco_tracts_2285_0.setVisible(true);lyr_king_snoco_tract_flood_intersect_1.setVisible(true);
var layersList = [lyr_king_snoco_tracts_2285_0,lyr_king_snoco_tract_flood_intersect_1];
lyr_king_snoco_tracts_2285_0.set('fieldAliases', {'fid': 'fid', 'STATEFP': 'STATEFP', 'COUNTYFP': 'COUNTYFP', 'TRACTCE': 'TRACTCE', 'GEOID': 'GEOID', 'GEOIDFQ': 'GEOIDFQ', 'NAME': 'NAME', 'NAMELSAD': 'NAMELSAD', 'MTFCC': 'MTFCC', 'FUNCSTAT': 'FUNCSTAT', 'ALAND': 'ALAND', 'AWATER': 'AWATER', 'INTPTLAT': 'INTPTLAT', 'INTPTLON': 'INTPTLON', });
lyr_king_snoco_tract_flood_intersect_1.set('fieldAliases', {'fid': 'fid', 'COUNTYFP': 'COUNTYFP', 'GEOID': 'GEOID', 'NAMELSAD': 'NAMELSAD', 'ALAND': 'ALAND', 'AWATER': 'AWATER', 'FLD_ZONE': 'FLD_ZONE', 'ZONE_SUBTY': 'ZONE_SUBTY', 'SFHA_TF': 'SFHA_TF', 'STATIC_BFE': 'STATIC_BFE', 'flood_acres': 'flood_acres', 'risk_tier': 'risk_tier', });
lyr_king_snoco_tracts_2285_0.set('fieldImages', {'fid': 'TextEdit', 'STATEFP': 'TextEdit', 'COUNTYFP': 'TextEdit', 'TRACTCE': 'TextEdit', 'GEOID': 'TextEdit', 'GEOIDFQ': 'TextEdit', 'NAME': 'TextEdit', 'NAMELSAD': 'TextEdit', 'MTFCC': 'TextEdit', 'FUNCSTAT': 'TextEdit', 'ALAND': 'TextEdit', 'AWATER': 'TextEdit', 'INTPTLAT': 'TextEdit', 'INTPTLON': 'TextEdit', });
lyr_king_snoco_tract_flood_intersect_1.set('fieldImages', {'fid': 'TextEdit', 'COUNTYFP': 'TextEdit', 'GEOID': 'TextEdit', 'NAMELSAD': 'TextEdit', 'ALAND': 'TextEdit', 'AWATER': 'TextEdit', 'FLD_ZONE': 'TextEdit', 'ZONE_SUBTY': 'TextEdit', 'SFHA_TF': 'TextEdit', 'STATIC_BFE': 'TextEdit', 'flood_acres': 'TextEdit', 'risk_tier': 'TextEdit', });
lyr_king_snoco_tracts_2285_0.set('fieldLabels', {'fid': 'no label', 'STATEFP': 'no label', 'COUNTYFP': 'no label', 'TRACTCE': 'no label', 'GEOID': 'no label', 'GEOIDFQ': 'no label', 'NAME': 'no label', 'NAMELSAD': 'no label', 'MTFCC': 'no label', 'FUNCSTAT': 'no label', 'ALAND': 'no label', 'AWATER': 'no label', 'INTPTLAT': 'no label', 'INTPTLON': 'no label', });
lyr_king_snoco_tract_flood_intersect_1.set('fieldLabels', {'fid': 'no label', 'COUNTYFP': 'no label', 'GEOID': 'no label', 'NAMELSAD': 'no label', 'ALAND': 'no label', 'AWATER': 'no label', 'FLD_ZONE': 'no label', 'ZONE_SUBTY': 'no label', 'SFHA_TF': 'no label', 'STATIC_BFE': 'no label', 'flood_acres': 'no label', 'risk_tier': 'no label', });
lyr_king_snoco_tract_flood_intersect_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
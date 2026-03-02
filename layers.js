ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32616").setExtent([470756.747754, 1552226.751491, 488153.777994, 1560925.266611]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_barrios_tgu_1 = new ol.format.GeoJSON();
var features_barrios_tgu_1 = format_barrios_tgu_1.readFeatures(json_barrios_tgu_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32616'});
var jsonSource_barrios_tgu_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_barrios_tgu_1.addFeatures(features_barrios_tgu_1);
var lyr_barrios_tgu_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_barrios_tgu_1, 
                style: style_barrios_tgu_1,
                popuplayertitle: 'barrios_tgu',
                interactive: true,
                title: '<img src="styles/legend/barrios_tgu_1.png" /> barrios_tgu'
            });
var format_ATMS_2 = new ol.format.GeoJSON();
var features_ATMS_2 = format_ATMS_2.readFeatures(json_ATMS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32616'});
var jsonSource_ATMS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ATMS_2.addFeatures(features_ATMS_2);
var lyr_ATMS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ATMS_2, 
                style: style_ATMS_2,
                popuplayertitle: 'ATMS',
                interactive: true,
                title: '<img src="styles/legend/ATMS_2.png" /> ATMS'
            });
var format_ATMSenTGU_3 = new ol.format.GeoJSON();
var features_ATMSenTGU_3 = format_ATMSenTGU_3.readFeatures(json_ATMSenTGU_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32616'});
var jsonSource_ATMSenTGU_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ATMSenTGU_3.addFeatures(features_ATMSenTGU_3);
var lyr_ATMSenTGU_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ATMSenTGU_3, 
                style: style_ATMSenTGU_3,
                popuplayertitle: 'ATMS en TGU',
                interactive: true,
                title: '<img src="styles/legend/ATMSenTGU_3.png" /> ATMS en TGU'
            });

lyr_OSMStandard_0.setVisible(true);lyr_barrios_tgu_1.setVisible(true);lyr_ATMS_2.setVisible(true);lyr_ATMSenTGU_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_barrios_tgu_1,lyr_ATMS_2,lyr_ATMSenTGU_3];
lyr_barrios_tgu_1.set('fieldAliases', {'SECTOR_SAN': 'SECTOR_SAN', 'OBSERVACIO': 'OBSERVACIO', 'NEIGH_UPPE': 'NEIGH_UPPE', 'COD_INE': 'COD_INE', 'AREA_SEGú': 'AREA_SEGú', 'AREAS_BATC': 'AREAS_BATC', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_ATMS_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'operator_w': 'operator_w', 'brand_wiki': 'brand_wiki', 'brand': 'brand', 'addr_stree': 'addr_stree', 'addr_house': 'addr_house', 'payment_on': 'payment_on', 'payment_li': 'payment_li', 'payment__1': 'payment__1', 'currency_X': 'currency_X', 'currency_H': 'currency_H', 'check_date': 'check_date', 'cash_in': 'cash_in', 'network': 'network', 'drive_thro': 'drive_thro', 'name': 'name', 'operator': 'operator', });
lyr_ATMSenTGU_3.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'operator_w': 'operator_w', 'brand_wiki': 'brand_wiki', 'brand': 'brand', 'addr_stree': 'addr_stree', 'addr_house': 'addr_house', 'payment_on': 'payment_on', 'payment_li': 'payment_li', 'payment__1': 'payment__1', 'currency_X': 'currency_X', 'currency_H': 'currency_H', 'check_date': 'check_date', 'cash_in': 'cash_in', 'network': 'network', 'drive_thro': 'drive_thro', 'name': 'name', 'operator': 'operator', });
lyr_barrios_tgu_1.set('fieldImages', {'SECTOR_SAN': 'TextEdit', 'OBSERVACIO': 'TextEdit', 'NEIGH_UPPE': 'TextEdit', 'COD_INE': 'TextEdit', 'AREA_SEGú': 'TextEdit', 'AREAS_BATC': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_ATMS_2.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'amenity': '', 'operator_w': '', 'brand_wiki': '', 'brand': '', 'addr_stree': '', 'addr_house': '', 'payment_on': '', 'payment_li': '', 'payment__1': '', 'currency_X': '', 'currency_H': '', 'check_date': '', 'cash_in': '', 'network': '', 'drive_thro': '', 'name': '', 'operator': '', });
lyr_ATMSenTGU_3.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'operator_w': 'TextEdit', 'brand_wiki': 'TextEdit', 'brand': 'TextEdit', 'addr_stree': 'TextEdit', 'addr_house': 'TextEdit', 'payment_on': 'TextEdit', 'payment_li': 'TextEdit', 'payment__1': 'TextEdit', 'currency_X': 'TextEdit', 'currency_H': 'TextEdit', 'check_date': 'TextEdit', 'cash_in': 'TextEdit', 'network': 'TextEdit', 'drive_thro': 'TextEdit', 'name': 'TextEdit', 'operator': 'TextEdit', });
lyr_barrios_tgu_1.set('fieldLabels', {'SECTOR_SAN': 'no label', 'OBSERVACIO': 'no label', 'NEIGH_UPPE': 'no label', 'COD_INE': 'no label', 'AREA_SEGú': 'no label', 'AREAS_BATC': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_ATMS_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'operator_w': 'no label', 'brand_wiki': 'no label', 'brand': 'no label', 'addr_stree': 'no label', 'addr_house': 'no label', 'payment_on': 'no label', 'payment_li': 'no label', 'payment__1': 'no label', 'currency_X': 'no label', 'currency_H': 'no label', 'check_date': 'no label', 'cash_in': 'no label', 'network': 'no label', 'drive_thro': 'no label', 'name': 'no label', 'operator': 'no label', });
lyr_ATMSenTGU_3.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'operator_w': 'no label', 'brand_wiki': 'no label', 'brand': 'no label', 'addr_stree': 'no label', 'addr_house': 'no label', 'payment_on': 'no label', 'payment_li': 'no label', 'payment__1': 'no label', 'currency_X': 'no label', 'currency_H': 'no label', 'check_date': 'no label', 'cash_in': 'no label', 'network': 'no label', 'drive_thro': 'no label', 'name': 'no label', 'operator': 'no label', });
lyr_ATMSenTGU_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
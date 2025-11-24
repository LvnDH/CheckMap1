var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_TAHNDCC9210_1 = new ol.format.GeoJSON();
var features_TAHNDCC9210_1 = format_TAHNDCC9210_1.readFeatures(json_TAHNDCC9210_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TAHNDCC9210_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TAHNDCC9210_1.addFeatures(features_TAHNDCC9210_1);
var lyr_TAHNDCC9210_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TAHNDCC9210_1, 
                style: style_TAHNDCC9210_1,
                popuplayertitle: 'TAH.ND.CC.9210',
                interactive: true,
                title: '<img src="styles/legend/TAHNDCC9210_1.png" /> TAH.ND.CC.9210'
            });
var format_RanhKCN_2 = new ol.format.GeoJSON();
var features_RanhKCN_2 = format_RanhKCN_2.readFeatures(json_RanhKCN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RanhKCN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RanhKCN_2.addFeatures(features_RanhKCN_2);
var lyr_RanhKCN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RanhKCN_2, 
                style: style_RanhKCN_2,
                popuplayertitle: 'RanhKCN',
                interactive: true,
                title: '<img src="styles/legend/RanhKCN_2.png" /> RanhKCN'
            });
var format_QHKCNTBCCMRTest_3 = new ol.format.GeoJSON();
var features_QHKCNTBCCMRTest_3 = format_QHKCNTBCCMRTest_3.readFeatures(json_QHKCNTBCCMRTest_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QHKCNTBCCMRTest_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QHKCNTBCCMRTest_3.addFeatures(features_QHKCNTBCCMRTest_3);
var lyr_QHKCNTBCCMRTest_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QHKCNTBCCMRTest_3, 
                style: style_QHKCNTBCCMRTest_3,
                popuplayertitle: 'QH.KCNTBCC.MR.Test',
                interactive: true,
    title: 'QH.KCNTBCC.MR.Test<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_0.png" /> CX<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_1.png" /> DV<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_2.png" /> E1<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_3.png" /> E2<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_4.png" /> E3<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_5.png" /> E4<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_6.png" /> F1<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_7.png" /> F10<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_8.png" /> F2<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_9.png" /> F3<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_10.png" /> F4<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_11.png" /> F5<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_12.png" /> F6<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_13.png" /> F7<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_14.png" /> F8<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_15.png" /> F9<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_16.png" /> GT<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_17.png" /> HT<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_18.png" /> VĐ4<br />\
    <img src="styles/legend/QHKCNTBCCMRTest_3_19.png" /> <br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_TAHNDCC9210_1.setVisible(true);lyr_RanhKCN_2.setVisible(true);lyr_QHKCNTBCCMRTest_3.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_TAHNDCC9210_1,lyr_RanhKCN_2,lyr_QHKCNTBCCMRTest_3];
lyr_TAHNDCC9210_1.set('fieldAliases', {'ma_xa': 'ma_xa', 'ten_xa': 'ten_xa', 'sap_nhap': 'sap_nhap', 'tru_so': 'tru_so', 'loai': 'loai', 'cap': 'cap', 'stt': 'stt', 'dtich_km2': 'dtich_km2', 'dan_so': 'dan_so', 'matdo_km2': 'matdo_km2', 'ma_tinh': 'ma_tinh', 'ten_tinh': 'ten_tinh', });
lyr_RanhKCN_2.set('fieldAliases', {'cadgeom_ty': 'cadgeom_ty', 'thickness': 'thickness', 'color': 'color', 'extentity_': 'extentity_', 'text': 'text', });
lyr_QHKCNTBCCMRTest_3.set('fieldAliases', {'Name': 'Name', 'STT': 'STT', 'Area': 'Area', 'Area_Ha': 'Area_Ha', });
lyr_TAHNDCC9210_1.set('fieldImages', {'ma_xa': 'TextEdit', 'ten_xa': 'TextEdit', 'sap_nhap': 'TextEdit', 'tru_so': 'TextEdit', 'loai': 'TextEdit', 'cap': 'Range', 'stt': 'Range', 'dtich_km2': 'TextEdit', 'dan_so': 'Range', 'matdo_km2': 'TextEdit', 'ma_tinh': 'TextEdit', 'ten_tinh': 'TextEdit', });
lyr_RanhKCN_2.set('fieldImages', {'cadgeom_ty': 'TextEdit', 'thickness': 'TextEdit', 'color': 'TextEdit', 'extentity_': 'TextEdit', 'text': 'TextEdit', });
lyr_QHKCNTBCCMRTest_3.set('fieldImages', {'Name': 'TextEdit', 'STT': 'TextEdit', 'Area': 'TextEdit', 'Area_Ha': 'TextEdit', });
lyr_TAHNDCC9210_1.set('fieldLabels', {'ma_xa': 'no label', 'ten_xa': 'no label', 'sap_nhap': 'no label', 'tru_so': 'no label', 'loai': 'no label', 'cap': 'no label', 'stt': 'no label', 'dtich_km2': 'no label', 'dan_so': 'no label', 'matdo_km2': 'no label', 'ma_tinh': 'no label', 'ten_tinh': 'no label', });
lyr_RanhKCN_2.set('fieldLabels', {'cadgeom_ty': 'no label', 'thickness': 'no label', 'color': 'no label', 'extentity_': 'no label', 'text': 'no label', });
lyr_QHKCNTBCCMRTest_3.set('fieldLabels', {'Name': 'inline label - visible with data', 'STT': 'inline label - visible with data', 'Area': 'hidden field', 'Area_Ha': 'inline label - visible with data', });
lyr_QHKCNTBCCMRTest_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
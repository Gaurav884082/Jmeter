/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9937247474747475, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "(Open Prodect Page)-0"], "isController": false}, {"data": [1.0, 500, 1500, "(Open Prodect Page)-1"], "isController": false}, {"data": [0.9978571428571429, 500, 1500, "(Open Product Page)-1"], "isController": false}, {"data": [1.0, 500, 1500, "(Open Product Page)-0"], "isController": false}, {"data": [0.9458333333333333, 500, 1500, "(Open Home Page)-1"], "isController": false}, {"data": [1.0, 500, 1500, "(Add to cart)-0"], "isController": false}, {"data": [0.9983333333333333, 500, 1500, "(Open Home Page)-0"], "isController": false}, {"data": [1.0, 500, 1500, "(Add to cart)-1"], "isController": false}, {"data": [0.9925, 500, 1500, "(Return to main menu)"], "isController": false}, {"data": [1.0, 500, 1500, "(Add to Cart)-0"], "isController": false}, {"data": [0.99875, 500, 1500, "(Add to Cart)-1"], "isController": false}, {"data": [1.0, 500, 1500, "Open Product Page-0"], "isController": false}, {"data": [0.9875, 500, 1500, "Add to cart"], "isController": false}, {"data": [0.9883333333333333, 500, 1500, "(Add to Cart)"], "isController": false}, {"data": [0.9977777777777778, 500, 1500, "Open Product Page-1"], "isController": false}, {"data": [0.9366666666666666, 500, 1500, "(Open Home Page)"], "isController": false}, {"data": [0.9866666666666667, 500, 1500, "(Return to Main Menu)"], "isController": false}, {"data": [0.9902777777777778, 500, 1500, "Open Product Page"], "isController": false}, {"data": [0.9908333333333333, 500, 1500, "Return to Main Menu"], "isController": false}, {"data": [1.0, 500, 1500, "(Return to main menu)-1"], "isController": false}, {"data": [0.9891666666666666, 500, 1500, "Add to Cart"], "isController": false}, {"data": [1.0, 500, 1500, "(Return to main menu)-0"], "isController": false}, {"data": [0.9975, 500, 1500, "HTTP Request-1"], "isController": false}, {"data": [1.0, 500, 1500, "HTTP Request-0"], "isController": false}, {"data": [1.0, 500, 1500, "Return to Main Menu-0"], "isController": false}, {"data": [0.9966666666666667, 500, 1500, "Return to Main Menu-1"], "isController": false}, {"data": [1.0, 500, 1500, "(Return to Main Menu)-0"], "isController": false}, {"data": [0.99, 500, 1500, "(Open Prodect Page)"], "isController": false}, {"data": [0.9975, 500, 1500, "(Return to Main Menu)-1"], "isController": false}, {"data": [0.9958333333333333, 500, 1500, "Add to Cart-1"], "isController": false}, {"data": [1.0, 500, 1500, "Add to Cart-0"], "isController": false}, {"data": [0.9908333333333333, 500, 1500, "(Add to cart)"], "isController": false}, {"data": [0.986547619047619, 500, 1500, "(Open Product Page)"], "isController": false}, {"data": [1.0, 500, 1500, "Add to cart-0"], "isController": false}, {"data": [0.9825, 500, 1500, "HTTP Request"], "isController": false}, {"data": [0.9941666666666666, 500, 1500, "Add to cart-1"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 39600, 0, 0.0, 262.61563131312954, 154, 1892, 196.0, 387.0, 405.0, 470.9900000000016, 395.40688966550175, 1381.958312531203, 86.79948826759859], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["(Open Prodect Page)-0", 600, 0, 0.0, 194.5399999999999, 159, 334, 187.0, 229.89999999999998, 249.94999999999993, 314.97, 6.6289552766484, 3.062007661967474, 1.1393516881739438], "isController": false}, {"data": ["(Open Prodect Page)-1", 600, 0, 0.0, 195.66333333333344, 160, 343, 191.0, 220.0, 236.0, 283.9100000000001, 6.6288088030580905, 32.308969468811455, 1.1393265130256094], "isController": false}, {"data": ["(Open Product Page)-1", 4200, 0, 0.0, 198.16690476190516, 158, 652, 191.0, 224.9000000000001, 249.0, 322.9899999999998, 44.06719197557418, 204.0997079237008, 7.653969588391443], "isController": false}, {"data": ["(Open Product Page)-0", 4200, 0, 0.0, 192.35857142857185, 159, 408, 185.0, 219.0, 242.0, 326.9899999999998, 44.07412848657838, 20.438393288139864, 7.655174381388125], "isController": false}, {"data": ["(Open Home Page)-1", 600, 0, 0.0, 259.3433333333334, 157, 1298, 192.0, 676.7999999999993, 771.0, 877.94, 6.554798112218143, 36.256227058206605, 0.9345708245936025], "isController": false}, {"data": ["(Add to cart)-0", 600, 0, 0.0, 191.86000000000004, 159, 376, 185.0, 218.0, 244.0, 291.97, 6.629101756711965, 3.0814965197215773, 1.1587980609877362], "isController": false}, {"data": ["(Open Home Page)-0", 600, 0, 0.0, 210.5050000000002, 154, 592, 187.0, 337.9, 365.0, 404.96000000000004, 6.525569355926304, 2.8230734615970245, 0.9304034433254301], "isController": false}, {"data": ["(Add to cart)-1", 600, 0, 0.0, 195.97833333333327, 160, 348, 191.0, 220.0, 240.94999999999993, 288.99, 6.6277836691410394, 34.679360253181336, 1.1585676531018028], "isController": false}, {"data": ["(Return to main menu)", 600, 0, 0.0, 385.61166666666645, 336, 561, 377.0, 432.0, 458.0, 530.8800000000001, 6.615360867935346, 39.453133613751135, 1.8864114974971886], "isController": false}, {"data": ["(Add to Cart)-0", 1200, 0, 0.0, 193.19666666666654, 159, 422, 186.0, 225.0, 242.9000000000001, 308.0, 13.049435611909784, 6.059576790491311, 2.2747307194588835], "isController": false}, {"data": ["(Add to Cart)-1", 1200, 0, 0.0, 199.37333333333348, 161, 597, 192.0, 227.0, 255.0, 318.9000000000001, 13.044896184367866, 68.34557424720079, 2.273939422763344], "isController": false}, {"data": ["Open Product Page-0", 1800, 0, 0.0, 191.79388888888883, 160, 428, 185.0, 218.0, 240.0, 294.98, 19.55777693268865, 9.110409762590319, 3.437890476449177], "isController": false}, {"data": ["Add to cart", 600, 0, 0.0, 394.52499999999964, 333, 1063, 380.0, 433.0, 461.94999999999993, 928.5500000000004, 6.613683711599299, 37.763875646212014, 2.312205828859911], "isController": false}, {"data": ["(Add to Cart)", 1200, 0, 0.0, 392.6108333333331, 331, 984, 381.0, 441.0, 471.0, 547.9300000000001, 13.020974619950303, 74.26660377716772, 4.539539003244393], "isController": false}, {"data": ["Open Product Page-1", 1800, 0, 0.0, 197.07444444444445, 158, 604, 191.0, 222.0, 241.0, 298.97, 19.57223786793089, 83.30943436232562, 3.4404324377222264], "isController": false}, {"data": ["(Open Home Page)", 600, 0, 0.0, 469.95, 327, 1892, 381.0, 1033.6, 1136.8999999999999, 1244.98, 6.51253663301856, 38.83990353305113, 1.857090524259199], "isController": false}, {"data": ["(Return to Main Menu)", 1200, 0, 0.0, 391.50416666666575, 330, 1003, 379.0, 440.0, 472.85000000000014, 560.8800000000001, 12.814762606522715, 76.4255422246428, 3.654209649516243], "isController": false}, {"data": ["Open Product Page", 1800, 0, 0.0, 388.9238888888891, 326, 1032, 379.0, 431.0, 456.9499999999998, 524.97, 19.519177591984125, 92.17601215068805, 6.862210872181919], "isController": false}, {"data": ["Return to Main Menu", 600, 0, 0.0, 388.86333333333357, 330, 990, 377.0, 428.79999999999995, 448.94999999999993, 550.95, 6.615579690170351, 39.454438640498374, 1.8864738960251393], "isController": false}, {"data": ["(Return to main menu)-1", 600, 0, 0.0, 195.17333333333323, 161, 350, 190.0, 222.89999999999998, 238.0, 297.9200000000001, 6.6285158752955216, 36.66397843522835, 0.9450813650323693], "isController": false}, {"data": ["Add to Cart", 600, 0, 0.0, 391.88000000000034, 330, 976, 379.0, 436.9, 466.94999999999993, 543.97, 6.616819956328989, 37.743013051677366, 2.313302289419705], "isController": false}, {"data": ["(Return to main menu)-0", 600, 0, 0.0, 190.39333333333343, 158, 331, 185.0, 217.0, 231.94999999999993, 291.9200000000001, 6.629101756711965, 2.8678633576400396, 0.9451648989061981], "isController": false}, {"data": ["HTTP Request-1", 600, 0, 0.0, 196.65333333333325, 154, 617, 188.0, 225.0, 253.89999999999986, 346.98, 6.619667030748354, 9.386480985006454, 0.8016003045046834], "isController": false}, {"data": ["HTTP Request-0", 600, 0, 0.0, 192.18499999999997, 158, 409, 185.0, 218.0, 240.0, 326.96000000000004, 6.628589104809041, 2.7187572500193333, 0.8026807119104699], "isController": false}, {"data": ["Return to Main Menu-0", 600, 0, 0.0, 192.13666666666674, 159, 411, 185.0, 221.0, 238.94999999999993, 300.8700000000001, 6.629760997116054, 2.8681485563695426, 0.9452588921669374], "isController": false}, {"data": ["Return to Main Menu-1", 600, 0, 0.0, 196.69666666666686, 161, 616, 190.0, 220.0, 240.94999999999993, 343.82000000000016, 6.6287355686902725, 36.66519361431807, 0.9451126885046677], "isController": false}, {"data": ["(Return to Main Menu)-0", 1200, 0, 0.0, 193.9566666666669, 159, 412, 186.0, 223.0, 247.9000000000001, 328.94000000000005, 12.84054187086695, 5.555039110150449, 1.830780383932202], "isController": false}, {"data": ["(Open Prodect Page)", 600, 0, 0.0, 390.25333333333367, 335, 570, 380.0, 439.0, 466.89999999999986, 520.98, 6.615871475670132, 35.301876702208595, 2.274205819761608], "isController": false}, {"data": ["(Return to Main Menu)-1", 1200, 0, 0.0, 197.4916666666667, 160, 622, 190.0, 227.0, 246.0, 314.9100000000001, 12.838069154399179, 71.01057001027046, 1.8304278286545705], "isController": false}, {"data": ["Add to Cart-1", 600, 0, 0.0, 199.28333333333322, 161, 597, 191.0, 227.79999999999995, 243.94999999999993, 329.85000000000014, 6.629687741707365, 34.7346432951758, 1.1589004939117369], "isController": false}, {"data": ["Add to Cart-0", 600, 0, 0.0, 192.53333333333345, 160, 415, 185.0, 220.0, 241.94999999999993, 326.9000000000001, 6.63012729844413, 3.0819732363861387, 1.1589773304897455], "isController": false}, {"data": ["(Add to cart)", 600, 0, 0.0, 387.8783333333334, 334, 592, 378.0, 431.0, 460.94999999999993, 532.99, 6.615214994487321, 37.68863699007718, 2.3127411797133406], "isController": false}, {"data": ["(Open Product Page)", 4200, 0, 0.0, 390.57761904761963, 327, 1029, 379.0, 434.0, 465.0, 551.9899999999998, 43.98734840074569, 224.1280588226053, 15.280203336754571], "isController": false}, {"data": ["Add to cart-0", 600, 0, 0.0, 193.5933333333331, 161, 409, 186.0, 222.79999999999995, 245.0, 357.93000000000006, 6.627344423089668, 3.0806796341705875, 1.158490870833057], "isController": false}, {"data": ["HTTP Request", 600, 0, 0.0, 388.8783333333334, 330, 1004, 374.0, 442.0, 471.94999999999993, 547.99, 6.604947105381932, 12.074668927026343, 1.5996356270846865], "isController": false}, {"data": ["Add to cart-1", 600, 0, 0.0, 200.8883333333334, 163, 669, 191.0, 227.0, 244.8499999999998, 554.7100000000003, 6.625880689975042, 34.75352068931245, 1.1582350034233717], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 39600, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});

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
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 1569.0, "series": [{"data": [[0.0, 3.0], [0.1, 3.0], [0.2, 3.0], [0.3, 3.0], [0.4, 3.0], [0.5, 3.0], [0.6, 3.0], [0.7, 3.0], [0.8, 3.0], [0.9, 3.0], [1.0, 3.0], [1.1, 3.0], [1.2, 3.0], [1.3, 3.0], [1.4, 3.0], [1.5, 3.0], [1.6, 3.0], [1.7, 3.0], [1.8, 3.0], [1.9, 3.0], [2.0, 3.0], [2.1, 3.0], [2.2, 3.0], [2.3, 3.0], [2.4, 3.0], [2.5, 3.0], [2.6, 3.0], [2.7, 4.0], [2.8, 4.0], [2.9, 4.0], [3.0, 4.0], [3.1, 4.0], [3.2, 4.0], [3.3, 4.0], [3.4, 4.0], [3.5, 4.0], [3.6, 4.0], [3.7, 4.0], [3.8, 4.0], [3.9, 4.0], [4.0, 4.0], [4.1, 4.0], [4.2, 4.0], [4.3, 4.0], [4.4, 4.0], [4.5, 4.0], [4.6, 4.0], [4.7, 4.0], [4.8, 4.0], [4.9, 4.0], [5.0, 4.0], [5.1, 4.0], [5.2, 4.0], [5.3, 4.0], [5.4, 4.0], [5.5, 4.0], [5.6, 4.0], [5.7, 4.0], [5.8, 4.0], [5.9, 4.0], [6.0, 4.0], [6.1, 4.0], [6.2, 4.0], [6.3, 4.0], [6.4, 4.0], [6.5, 4.0], [6.6, 4.0], [6.7, 4.0], [6.8, 4.0], [6.9, 4.0], [7.0, 4.0], [7.1, 4.0], [7.2, 4.0], [7.3, 4.0], [7.4, 4.0], [7.5, 4.0], [7.6, 4.0], [7.7, 4.0], [7.8, 4.0], [7.9, 4.0], [8.0, 4.0], [8.1, 4.0], [8.2, 4.0], [8.3, 4.0], [8.4, 4.0], [8.5, 4.0], [8.6, 4.0], [8.7, 4.0], [8.8, 4.0], [8.9, 4.0], [9.0, 4.0], [9.1, 4.0], [9.2, 4.0], [9.3, 4.0], [9.4, 5.0], [9.5, 5.0], [9.6, 5.0], [9.7, 5.0], [9.8, 5.0], [9.9, 5.0], [10.0, 5.0], [10.1, 5.0], [10.2, 5.0], [10.3, 5.0], [10.4, 5.0], [10.5, 5.0], [10.6, 5.0], [10.7, 5.0], [10.8, 5.0], [10.9, 5.0], [11.0, 5.0], [11.1, 5.0], [11.2, 5.0], [11.3, 5.0], [11.4, 5.0], [11.5, 5.0], [11.6, 5.0], [11.7, 5.0], [11.8, 5.0], [11.9, 5.0], [12.0, 5.0], [12.1, 5.0], [12.2, 5.0], [12.3, 5.0], [12.4, 5.0], [12.5, 5.0], [12.6, 5.0], [12.7, 5.0], [12.8, 5.0], [12.9, 5.0], [13.0, 5.0], [13.1, 5.0], [13.2, 5.0], [13.3, 5.0], [13.4, 6.0], [13.5, 6.0], [13.6, 6.0], [13.7, 6.0], [13.8, 6.0], [13.9, 6.0], [14.0, 6.0], [14.1, 6.0], [14.2, 6.0], [14.3, 6.0], [14.4, 6.0], [14.5, 6.0], [14.6, 6.0], [14.7, 6.0], [14.8, 6.0], [14.9, 6.0], [15.0, 6.0], [15.1, 6.0], [15.2, 6.0], [15.3, 6.0], [15.4, 7.0], [15.5, 7.0], [15.6, 7.0], [15.7, 7.0], [15.8, 7.0], [15.9, 7.0], [16.0, 7.0], [16.1, 7.0], [16.2, 7.0], [16.3, 7.0], [16.4, 8.0], [16.5, 8.0], [16.6, 8.0], [16.7, 8.0], [16.8, 8.0], [16.9, 8.0], [17.0, 8.0], [17.1, 8.0], [17.2, 8.0], [17.3, 8.0], [17.4, 9.0], [17.5, 9.0], [17.6, 9.0], [17.7, 9.0], [17.8, 9.0], [17.9, 9.0], [18.0, 9.0], [18.1, 11.0], [18.2, 11.0], [18.3, 11.0], [18.4, 14.0], [18.5, 14.0], [18.6, 14.0], [18.7, 123.0], [18.8, 123.0], [18.9, 123.0], [19.0, 124.0], [19.1, 124.0], [19.2, 124.0], [19.3, 124.0], [19.4, 126.0], [19.5, 126.0], [19.6, 126.0], [19.7, 127.0], [19.8, 127.0], [19.9, 127.0], [20.0, 127.0], [20.1, 127.0], [20.2, 127.0], [20.3, 127.0], [20.4, 128.0], [20.5, 128.0], [20.6, 128.0], [20.7, 129.0], [20.8, 129.0], [20.9, 129.0], [21.0, 131.0], [21.1, 131.0], [21.2, 131.0], [21.3, 131.0], [21.4, 131.0], [21.5, 131.0], [21.6, 131.0], [21.7, 133.0], [21.8, 133.0], [21.9, 133.0], [22.0, 133.0], [22.1, 133.0], [22.2, 133.0], [22.3, 133.0], [22.4, 135.0], [22.5, 135.0], [22.6, 135.0], [22.7, 142.0], [22.8, 142.0], [22.9, 142.0], [23.0, 149.0], [23.1, 149.0], [23.2, 149.0], [23.3, 149.0], [23.4, 160.0], [23.5, 160.0], [23.6, 160.0], [23.7, 165.0], [23.8, 165.0], [23.9, 165.0], [24.0, 165.0], [24.1, 165.0], [24.2, 165.0], [24.3, 165.0], [24.4, 166.0], [24.5, 166.0], [24.6, 166.0], [24.7, 170.0], [24.8, 170.0], [24.9, 170.0], [25.0, 177.0], [25.1, 177.0], [25.2, 177.0], [25.3, 177.0], [25.4, 199.0], [25.5, 199.0], [25.6, 199.0], [25.7, 205.0], [25.8, 205.0], [25.9, 205.0], [26.0, 208.0], [26.1, 208.0], [26.2, 208.0], [26.3, 208.0], [26.4, 212.0], [26.5, 212.0], [26.6, 212.0], [26.7, 214.0], [26.8, 214.0], [26.9, 214.0], [27.0, 219.0], [27.1, 219.0], [27.2, 219.0], [27.3, 219.0], [27.4, 230.0], [27.5, 230.0], [27.6, 230.0], [27.7, 234.0], [27.8, 234.0], [27.9, 234.0], [28.0, 234.0], [28.1, 234.0], [28.2, 234.0], [28.3, 234.0], [28.4, 245.0], [28.5, 245.0], [28.6, 245.0], [28.7, 248.0], [28.8, 248.0], [28.9, 248.0], [29.0, 253.0], [29.1, 253.0], [29.2, 253.0], [29.3, 253.0], [29.4, 266.0], [29.5, 266.0], [29.6, 266.0], [29.7, 266.0], [29.8, 266.0], [29.9, 266.0], [30.0, 268.0], [30.1, 268.0], [30.2, 268.0], [30.3, 268.0], [30.4, 271.0], [30.5, 271.0], [30.6, 271.0], [30.7, 275.0], [30.8, 275.0], [30.9, 275.0], [31.0, 278.0], [31.1, 278.0], [31.2, 278.0], [31.3, 278.0], [31.4, 298.0], [31.5, 298.0], [31.6, 298.0], [31.7, 304.0], [31.8, 304.0], [31.9, 304.0], [32.0, 308.0], [32.1, 308.0], [32.2, 308.0], [32.3, 308.0], [32.4, 309.0], [32.5, 309.0], [32.6, 309.0], [32.7, 327.0], [32.8, 327.0], [32.9, 327.0], [33.0, 329.0], [33.1, 329.0], [33.2, 329.0], [33.3, 329.0], [33.4, 333.0], [33.5, 333.0], [33.6, 333.0], [33.7, 339.0], [33.8, 339.0], [33.9, 339.0], [34.0, 359.0], [34.1, 359.0], [34.2, 359.0], [34.3, 359.0], [34.4, 360.0], [34.5, 360.0], [34.6, 360.0], [34.7, 373.0], [34.8, 373.0], [34.9, 373.0], [35.0, 385.0], [35.1, 385.0], [35.2, 385.0], [35.3, 385.0], [35.4, 385.0], [35.5, 385.0], [35.6, 385.0], [35.7, 393.0], [35.8, 393.0], [35.9, 393.0], [36.0, 394.0], [36.1, 394.0], [36.2, 394.0], [36.3, 394.0], [36.4, 395.0], [36.5, 395.0], [36.6, 395.0], [36.7, 399.0], [36.8, 399.0], [36.9, 399.0], [37.0, 403.0], [37.1, 403.0], [37.2, 403.0], [37.3, 403.0], [37.4, 411.0], [37.5, 411.0], [37.6, 411.0], [37.7, 413.0], [37.8, 413.0], [37.9, 413.0], [38.0, 413.0], [38.1, 413.0], [38.2, 413.0], [38.3, 413.0], [38.4, 418.0], [38.5, 418.0], [38.6, 418.0], [38.7, 421.0], [38.8, 421.0], [38.9, 421.0], [39.0, 421.0], [39.1, 424.0], [39.2, 424.0], [39.3, 424.0], [39.4, 433.0], [39.5, 433.0], [39.6, 433.0], [39.7, 438.0], [39.8, 438.0], [39.9, 438.0], [40.0, 438.0], [40.1, 439.0], [40.2, 439.0], [40.3, 439.0], [40.4, 445.0], [40.5, 445.0], [40.6, 445.0], [40.7, 446.0], [40.8, 446.0], [40.9, 446.0], [41.0, 446.0], [41.1, 462.0], [41.2, 462.0], [41.3, 462.0], [41.4, 464.0], [41.5, 464.0], [41.6, 464.0], [41.7, 464.0], [41.8, 464.0], [41.9, 464.0], [42.0, 464.0], [42.1, 466.0], [42.2, 466.0], [42.3, 466.0], [42.4, 467.0], [42.5, 467.0], [42.6, 467.0], [42.7, 478.0], [42.8, 478.0], [42.9, 478.0], [43.0, 478.0], [43.1, 480.0], [43.2, 480.0], [43.3, 480.0], [43.4, 482.0], [43.5, 482.0], [43.6, 482.0], [43.7, 489.0], [43.8, 489.0], [43.9, 489.0], [44.0, 489.0], [44.1, 492.0], [44.2, 492.0], [44.3, 492.0], [44.4, 495.0], [44.5, 495.0], [44.6, 495.0], [44.7, 497.0], [44.8, 497.0], [44.9, 497.0], [45.0, 497.0], [45.1, 502.0], [45.2, 502.0], [45.3, 502.0], [45.4, 508.0], [45.5, 508.0], [45.6, 508.0], [45.7, 518.0], [45.8, 518.0], [45.9, 518.0], [46.0, 518.0], [46.1, 528.0], [46.2, 528.0], [46.3, 528.0], [46.4, 532.0], [46.5, 532.0], [46.6, 532.0], [46.7, 535.0], [46.8, 535.0], [46.9, 535.0], [47.0, 535.0], [47.1, 536.0], [47.2, 536.0], [47.3, 536.0], [47.4, 542.0], [47.5, 542.0], [47.6, 542.0], [47.7, 545.0], [47.8, 545.0], [47.9, 545.0], [48.0, 545.0], [48.1, 557.0], [48.2, 557.0], [48.3, 557.0], [48.4, 563.0], [48.5, 563.0], [48.6, 563.0], [48.7, 564.0], [48.8, 564.0], [48.9, 564.0], [49.0, 564.0], [49.1, 569.0], [49.2, 569.0], [49.3, 569.0], [49.4, 571.0], [49.5, 571.0], [49.6, 571.0], [49.7, 576.0], [49.8, 576.0], [49.9, 576.0], [50.0, 576.0], [50.1, 584.0], [50.2, 584.0], [50.3, 584.0], [50.4, 587.0], [50.5, 587.0], [50.6, 587.0], [50.7, 590.0], [50.8, 590.0], [50.9, 590.0], [51.0, 590.0], [51.1, 591.0], [51.2, 591.0], [51.3, 591.0], [51.4, 597.0], [51.5, 597.0], [51.6, 597.0], [51.7, 605.0], [51.8, 605.0], [51.9, 605.0], [52.0, 605.0], [52.1, 613.0], [52.2, 613.0], [52.3, 613.0], [52.4, 620.0], [52.5, 620.0], [52.6, 620.0], [52.7, 622.0], [52.8, 622.0], [52.9, 622.0], [53.0, 622.0], [53.1, 623.0], [53.2, 623.0], [53.3, 623.0], [53.4, 624.0], [53.5, 624.0], [53.6, 624.0], [53.7, 624.0], [53.8, 624.0], [53.9, 624.0], [54.0, 624.0], [54.1, 633.0], [54.2, 633.0], [54.3, 633.0], [54.4, 633.0], [54.5, 633.0], [54.6, 633.0], [54.7, 637.0], [54.8, 637.0], [54.9, 637.0], [55.0, 637.0], [55.1, 644.0], [55.2, 644.0], [55.3, 644.0], [55.4, 649.0], [55.5, 649.0], [55.6, 649.0], [55.7, 653.0], [55.8, 653.0], [55.9, 653.0], [56.0, 653.0], [56.1, 660.0], [56.2, 660.0], [56.3, 660.0], [56.4, 666.0], [56.5, 666.0], [56.6, 666.0], [56.7, 666.0], [56.8, 666.0], [56.9, 666.0], [57.0, 666.0], [57.1, 670.0], [57.2, 670.0], [57.3, 670.0], [57.4, 676.0], [57.5, 676.0], [57.6, 676.0], [57.7, 691.0], [57.8, 691.0], [57.9, 691.0], [58.0, 691.0], [58.1, 693.0], [58.2, 693.0], [58.3, 693.0], [58.4, 695.0], [58.5, 695.0], [58.6, 695.0], [58.7, 700.0], [58.8, 700.0], [58.9, 700.0], [59.0, 700.0], [59.1, 701.0], [59.2, 701.0], [59.3, 701.0], [59.4, 704.0], [59.5, 704.0], [59.6, 704.0], [59.7, 705.0], [59.8, 705.0], [59.9, 705.0], [60.0, 705.0], [60.1, 707.0], [60.2, 707.0], [60.3, 707.0], [60.4, 721.0], [60.5, 721.0], [60.6, 721.0], [60.7, 726.0], [60.8, 726.0], [60.9, 726.0], [61.0, 726.0], [61.1, 733.0], [61.2, 733.0], [61.3, 733.0], [61.4, 734.0], [61.5, 734.0], [61.6, 734.0], [61.7, 745.0], [61.8, 745.0], [61.9, 745.0], [62.0, 745.0], [62.1, 754.0], [62.2, 754.0], [62.3, 754.0], [62.4, 757.0], [62.5, 757.0], [62.6, 757.0], [62.7, 763.0], [62.8, 763.0], [62.9, 763.0], [63.0, 763.0], [63.1, 765.0], [63.2, 765.0], [63.3, 765.0], [63.4, 769.0], [63.5, 769.0], [63.6, 769.0], [63.7, 787.0], [63.8, 787.0], [63.9, 787.0], [64.0, 787.0], [64.1, 790.0], [64.2, 790.0], [64.3, 790.0], [64.4, 792.0], [64.5, 792.0], [64.6, 792.0], [64.7, 800.0], [64.8, 800.0], [64.9, 800.0], [65.0, 800.0], [65.1, 801.0], [65.2, 801.0], [65.3, 801.0], [65.4, 823.0], [65.5, 823.0], [65.6, 823.0], [65.7, 824.0], [65.8, 824.0], [65.9, 824.0], [66.0, 824.0], [66.1, 824.0], [66.2, 824.0], [66.3, 824.0], [66.4, 831.0], [66.5, 831.0], [66.6, 831.0], [66.7, 833.0], [66.8, 833.0], [66.9, 833.0], [67.0, 833.0], [67.1, 841.0], [67.2, 841.0], [67.3, 841.0], [67.4, 851.0], [67.5, 851.0], [67.6, 851.0], [67.7, 853.0], [67.8, 853.0], [67.9, 853.0], [68.0, 853.0], [68.1, 857.0], [68.2, 857.0], [68.3, 857.0], [68.4, 861.0], [68.5, 861.0], [68.6, 861.0], [68.7, 861.0], [68.8, 861.0], [68.9, 861.0], [69.0, 861.0], [69.1, 866.0], [69.2, 866.0], [69.3, 866.0], [69.4, 866.0], [69.5, 866.0], [69.6, 866.0], [69.7, 866.0], [69.8, 866.0], [69.9, 866.0], [70.0, 866.0], [70.1, 873.0], [70.2, 873.0], [70.3, 873.0], [70.4, 873.0], [70.5, 873.0], [70.6, 873.0], [70.7, 876.0], [70.8, 876.0], [70.9, 876.0], [71.0, 876.0], [71.1, 895.0], [71.2, 895.0], [71.3, 895.0], [71.4, 898.0], [71.5, 898.0], [71.6, 898.0], [71.7, 898.0], [71.8, 898.0], [71.9, 898.0], [72.0, 898.0], [72.1, 900.0], [72.2, 900.0], [72.3, 900.0], [72.4, 901.0], [72.5, 901.0], [72.6, 901.0], [72.7, 907.0], [72.8, 907.0], [72.9, 907.0], [73.0, 907.0], [73.1, 908.0], [73.2, 908.0], [73.3, 908.0], [73.4, 926.0], [73.5, 926.0], [73.6, 926.0], [73.7, 926.0], [73.8, 926.0], [73.9, 926.0], [74.0, 926.0], [74.1, 928.0], [74.2, 928.0], [74.3, 928.0], [74.4, 928.0], [74.5, 928.0], [74.6, 928.0], [74.7, 932.0], [74.8, 932.0], [74.9, 932.0], [75.0, 932.0], [75.1, 935.0], [75.2, 935.0], [75.3, 935.0], [75.4, 943.0], [75.5, 943.0], [75.6, 943.0], [75.7, 944.0], [75.8, 944.0], [75.9, 944.0], [76.0, 944.0], [76.1, 951.0], [76.2, 951.0], [76.3, 951.0], [76.4, 956.0], [76.5, 956.0], [76.6, 956.0], [76.7, 960.0], [76.8, 960.0], [76.9, 960.0], [77.0, 960.0], [77.1, 960.0], [77.2, 960.0], [77.3, 960.0], [77.4, 961.0], [77.5, 961.0], [77.6, 961.0], [77.7, 964.0], [77.8, 964.0], [77.9, 964.0], [78.0, 964.0], [78.1, 965.0], [78.2, 965.0], [78.3, 965.0], [78.4, 971.0], [78.5, 971.0], [78.6, 971.0], [78.7, 982.0], [78.8, 982.0], [78.9, 982.0], [79.0, 982.0], [79.1, 988.0], [79.2, 988.0], [79.3, 988.0], [79.4, 995.0], [79.5, 995.0], [79.6, 995.0], [79.7, 1001.0], [79.8, 1001.0], [79.9, 1001.0], [80.0, 1001.0], [80.1, 1006.0], [80.2, 1006.0], [80.3, 1006.0], [80.4, 1008.0], [80.5, 1008.0], [80.6, 1008.0], [80.7, 1011.0], [80.8, 1011.0], [80.9, 1011.0], [81.0, 1011.0], [81.1, 1012.0], [81.2, 1012.0], [81.3, 1012.0], [81.4, 1015.0], [81.5, 1015.0], [81.6, 1015.0], [81.7, 1021.0], [81.8, 1021.0], [81.9, 1021.0], [82.0, 1021.0], [82.1, 1025.0], [82.2, 1025.0], [82.3, 1025.0], [82.4, 1038.0], [82.5, 1038.0], [82.6, 1038.0], [82.7, 1039.0], [82.8, 1039.0], [82.9, 1039.0], [83.0, 1048.0], [83.1, 1048.0], [83.2, 1048.0], [83.3, 1048.0], [83.4, 1050.0], [83.5, 1050.0], [83.6, 1050.0], [83.7, 1065.0], [83.8, 1065.0], [83.9, 1065.0], [84.0, 1066.0], [84.1, 1066.0], [84.2, 1066.0], [84.3, 1066.0], [84.4, 1074.0], [84.5, 1074.0], [84.6, 1074.0], [84.7, 1079.0], [84.8, 1079.0], [84.9, 1079.0], [85.0, 1083.0], [85.1, 1083.0], [85.2, 1083.0], [85.3, 1083.0], [85.4, 1086.0], [85.5, 1086.0], [85.6, 1086.0], [85.7, 1096.0], [85.8, 1096.0], [85.9, 1096.0], [86.0, 1097.0], [86.1, 1097.0], [86.2, 1097.0], [86.3, 1097.0], [86.4, 1106.0], [86.5, 1106.0], [86.6, 1106.0], [86.7, 1109.0], [86.8, 1109.0], [86.9, 1109.0], [87.0, 1110.0], [87.1, 1110.0], [87.2, 1110.0], [87.3, 1110.0], [87.4, 1111.0], [87.5, 1111.0], [87.6, 1111.0], [87.7, 1119.0], [87.8, 1119.0], [87.9, 1119.0], [88.0, 1128.0], [88.1, 1128.0], [88.2, 1128.0], [88.3, 1128.0], [88.4, 1131.0], [88.5, 1131.0], [88.6, 1131.0], [88.7, 1137.0], [88.8, 1137.0], [88.9, 1137.0], [89.0, 1142.0], [89.1, 1142.0], [89.2, 1142.0], [89.3, 1142.0], [89.4, 1143.0], [89.5, 1143.0], [89.6, 1143.0], [89.7, 1150.0], [89.8, 1150.0], [89.9, 1150.0], [90.0, 1155.0], [90.1, 1155.0], [90.2, 1155.0], [90.3, 1155.0], [90.4, 1165.0], [90.5, 1165.0], [90.6, 1165.0], [90.7, 1175.0], [90.8, 1175.0], [90.9, 1175.0], [91.0, 1193.0], [91.1, 1193.0], [91.2, 1193.0], [91.3, 1193.0], [91.4, 1200.0], [91.5, 1200.0], [91.6, 1200.0], [91.7, 1204.0], [91.8, 1204.0], [91.9, 1204.0], [92.0, 1209.0], [92.1, 1209.0], [92.2, 1209.0], [92.3, 1209.0], [92.4, 1225.0], [92.5, 1225.0], [92.6, 1225.0], [92.7, 1229.0], [92.8, 1229.0], [92.9, 1229.0], [93.0, 1238.0], [93.1, 1238.0], [93.2, 1238.0], [93.3, 1238.0], [93.4, 1241.0], [93.5, 1241.0], [93.6, 1241.0], [93.7, 1246.0], [93.8, 1246.0], [93.9, 1246.0], [94.0, 1273.0], [94.1, 1273.0], [94.2, 1273.0], [94.3, 1273.0], [94.4, 1277.0], [94.5, 1277.0], [94.6, 1277.0], [94.7, 1291.0], [94.8, 1291.0], [94.9, 1291.0], [95.0, 1305.0], [95.1, 1305.0], [95.2, 1305.0], [95.3, 1305.0], [95.4, 1309.0], [95.5, 1309.0], [95.6, 1309.0], [95.7, 1348.0], [95.8, 1348.0], [95.9, 1348.0], [96.0, 1351.0], [96.1, 1351.0], [96.2, 1351.0], [96.3, 1351.0], [96.4, 1371.0], [96.5, 1371.0], [96.6, 1371.0], [96.7, 1402.0], [96.8, 1402.0], [96.9, 1402.0], [97.0, 1448.0], [97.1, 1448.0], [97.2, 1448.0], [97.3, 1448.0], [97.4, 1487.0], [97.5, 1487.0], [97.6, 1487.0], [97.7, 1500.0], [97.8, 1500.0], [97.9, 1500.0], [98.0, 1539.0], [98.1, 1539.0], [98.2, 1539.0], [98.3, 1539.0], [98.4, 1544.0], [98.5, 1544.0], [98.6, 1544.0], [98.7, 1545.0], [98.8, 1545.0], [98.9, 1545.0], [99.0, 1557.0], [99.1, 1557.0], [99.2, 1557.0], [99.3, 1557.0], [99.4, 1558.0], [99.5, 1558.0], [99.6, 1558.0], [99.7, 1569.0], [99.8, 1569.0], [99.9, 1569.0]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 56.0, "series": [{"data": [[0.0, 56.0], [600.0, 21.0], [700.0, 18.0], [200.0, 18.0], [800.0, 22.0], [900.0, 23.0], [1000.0, 20.0], [1100.0, 15.0], [1200.0, 11.0], [300.0, 16.0], [1300.0, 5.0], [1400.0, 3.0], [1500.0, 7.0], [100.0, 21.0], [400.0, 24.0], [500.0, 20.0]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1500.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 6.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 159.0, "series": [{"data": [[0.0, 64.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 159.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 6.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 71.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 20.056666666666665, "minX": 1.76401452E12, "maxY": 20.056666666666665, "series": [{"data": [[1.76401452E12, 20.056666666666665]], "isOverall": false, "label": "Load Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401452E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 4.0, "minX": 3.0, "maxY": 1544.5, "series": [{"data": [[33.0, 4.0], [34.0, 967.4285714285714], [36.0, 1056.3333333333333], [38.0, 1126.5], [41.0, 1174.0], [43.0, 1544.5], [3.0, 770.0], [4.0, 642.0], [5.0, 228.4], [6.0, 494.6666666666667], [7.0, 718.0], [8.0, 424.4], [9.0, 275.44444444444446], [10.0, 361.44444444444446], [11.0, 622.4705882352943], [12.0, 46.33333333333333], [13.0, 513.4166666666667], [14.0, 475.6363636363636], [15.0, 573.6111111111112], [16.0, 675.1111111111111], [17.0, 526.4545454545455], [18.0, 90.2], [19.0, 457.5833333333333], [20.0, 400.8], [21.0, 708.2692307692307], [22.0, 706.3333333333333], [23.0, 528.4], [24.0, 692.0], [25.0, 465.57142857142856], [26.0, 603.4], [27.0, 702.0833333333335], [28.0, 681.4347826086957], [29.0, 443.66666666666663], [30.0, 7.666666666666667], [31.0, 755.625]], "isOverall": false, "label": "Add Course", "isController": false}, {"data": [[20.056666666666665, 587.6366666666668]], "isOverall": false, "label": "Add Course-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 43.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 914.25, "minX": 1.76401452E12, "maxY": 1660.6333333333334, "series": [{"data": [[1.76401452E12, 914.25]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.76401452E12, 1660.6333333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401452E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 587.6366666666668, "minX": 1.76401452E12, "maxY": 587.6366666666668, "series": [{"data": [[1.76401452E12, 587.6366666666668]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401452E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 587.3233333333335, "minX": 1.76401452E12, "maxY": 587.3233333333335, "series": [{"data": [[1.76401452E12, 587.3233333333335]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401452E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 2.206666666666668, "minX": 1.76401452E12, "maxY": 2.206666666666668, "series": [{"data": [[1.76401452E12, 2.206666666666668]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401452E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 131.0, "minX": 1.76401452E12, "maxY": 1569.0, "series": [{"data": [[1.76401452E12, 1569.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.76401452E12, 131.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.76401452E12, 1225.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.76401452E12, 1557.7]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.76401452E12, 745.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.76401452E12, 1361.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401452E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 4.0, "minX": 1.0, "maxY": 995.0, "series": [{"data": [[33.0, 693.0], [32.0, 676.0], [34.0, 654.5], [42.0, 995.0], [25.0, 851.0], [30.0, 666.0], [31.0, 793.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[1.0, 123.0], [8.0, 5.0], [33.0, 4.5], [32.0, 5.0], [34.0, 6.0], [42.0, 8.0], [25.0, 4.5], [30.0, 5.0], [31.0, 4.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 42.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 4.0, "minX": 1.0, "maxY": 995.0, "series": [{"data": [[33.0, 693.0], [32.0, 675.0], [34.0, 654.5], [42.0, 995.0], [25.0, 851.0], [30.0, 666.0], [31.0, 793.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[1.0, 122.0], [8.0, 5.0], [33.0, 4.5], [32.0, 4.0], [34.0, 6.0], [42.0, 8.0], [25.0, 4.5], [30.0, 4.0], [31.0, 4.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 42.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 5.0, "minX": 1.76401452E12, "maxY": 5.0, "series": [{"data": [[1.76401452E12, 5.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401452E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.23333333333333334, "minX": 1.76401452E12, "maxY": 3.816666666666667, "series": [{"data": [[1.76401452E12, 3.816666666666667]], "isOverall": false, "label": "201", "isController": false}, {"data": [[1.76401452E12, 0.95]], "isOverall": false, "label": "400", "isController": false}, {"data": [[1.76401452E12, 0.23333333333333334]], "isOverall": false, "label": "500", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401452E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 1.1833333333333333, "minX": 1.76401452E12, "maxY": 3.816666666666667, "series": [{"data": [[1.76401452E12, 1.1833333333333333]], "isOverall": false, "label": "Add Course-failure", "isController": false}, {"data": [[1.76401452E12, 3.816666666666667]], "isOverall": false, "label": "Add Course-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401452E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 1.1833333333333333, "minX": 1.76401452E12, "maxY": 3.816666666666667, "series": [{"data": [[1.76401452E12, 3.816666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.76401452E12, 1.1833333333333333]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401452E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}


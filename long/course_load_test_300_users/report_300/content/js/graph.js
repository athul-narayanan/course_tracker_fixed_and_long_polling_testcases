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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 1385.0, "series": [{"data": [[0.0, 2.0], [0.1, 2.0], [0.2, 2.0], [0.3, 2.0], [0.4, 2.0], [0.5, 2.0], [0.6, 2.0], [0.7, 3.0], [0.8, 3.0], [0.9, 3.0], [1.0, 3.0], [1.1, 3.0], [1.2, 3.0], [1.3, 3.0], [1.4, 3.0], [1.5, 3.0], [1.6, 3.0], [1.7, 3.0], [1.8, 3.0], [1.9, 3.0], [2.0, 3.0], [2.1, 3.0], [2.2, 3.0], [2.3, 3.0], [2.4, 3.0], [2.5, 3.0], [2.6, 3.0], [2.7, 3.0], [2.8, 3.0], [2.9, 3.0], [3.0, 3.0], [3.1, 3.0], [3.2, 3.0], [3.3, 3.0], [3.4, 3.0], [3.5, 3.0], [3.6, 3.0], [3.7, 3.0], [3.8, 3.0], [3.9, 3.0], [4.0, 3.0], [4.1, 3.0], [4.2, 3.0], [4.3, 3.0], [4.4, 3.0], [4.5, 3.0], [4.6, 3.0], [4.7, 3.0], [4.8, 3.0], [4.9, 3.0], [5.0, 3.0], [5.1, 3.0], [5.2, 3.0], [5.3, 3.0], [5.4, 3.0], [5.5, 3.0], [5.6, 3.0], [5.7, 3.0], [5.8, 3.0], [5.9, 3.0], [6.0, 4.0], [6.1, 4.0], [6.2, 4.0], [6.3, 4.0], [6.4, 4.0], [6.5, 4.0], [6.6, 4.0], [6.7, 4.0], [6.8, 4.0], [6.9, 4.0], [7.0, 4.0], [7.1, 4.0], [7.2, 4.0], [7.3, 4.0], [7.4, 4.0], [7.5, 4.0], [7.6, 4.0], [7.7, 4.0], [7.8, 4.0], [7.9, 4.0], [8.0, 4.0], [8.1, 4.0], [8.2, 4.0], [8.3, 4.0], [8.4, 4.0], [8.5, 4.0], [8.6, 4.0], [8.7, 4.0], [8.8, 4.0], [8.9, 4.0], [9.0, 4.0], [9.1, 4.0], [9.2, 4.0], [9.3, 4.0], [9.4, 4.0], [9.5, 4.0], [9.6, 4.0], [9.7, 4.0], [9.8, 4.0], [9.9, 4.0], [10.0, 4.0], [10.1, 4.0], [10.2, 4.0], [10.3, 4.0], [10.4, 4.0], [10.5, 4.0], [10.6, 4.0], [10.7, 4.0], [10.8, 4.0], [10.9, 4.0], [11.0, 4.0], [11.1, 4.0], [11.2, 4.0], [11.3, 4.0], [11.4, 5.0], [11.5, 5.0], [11.6, 5.0], [11.7, 5.0], [11.8, 5.0], [11.9, 5.0], [12.0, 5.0], [12.1, 5.0], [12.2, 5.0], [12.3, 5.0], [12.4, 5.0], [12.5, 5.0], [12.6, 5.0], [12.7, 5.0], [12.8, 5.0], [12.9, 5.0], [13.0, 5.0], [13.1, 5.0], [13.2, 5.0], [13.3, 5.0], [13.4, 5.0], [13.5, 5.0], [13.6, 5.0], [13.7, 5.0], [13.8, 5.0], [13.9, 5.0], [14.0, 5.0], [14.1, 5.0], [14.2, 5.0], [14.3, 5.0], [14.4, 5.0], [14.5, 5.0], [14.6, 5.0], [14.7, 5.0], [14.8, 5.0], [14.9, 5.0], [15.0, 5.0], [15.1, 5.0], [15.2, 5.0], [15.3, 5.0], [15.4, 6.0], [15.5, 6.0], [15.6, 6.0], [15.7, 6.0], [15.8, 6.0], [15.9, 6.0], [16.0, 6.0], [16.1, 6.0], [16.2, 6.0], [16.3, 6.0], [16.4, 6.0], [16.5, 6.0], [16.6, 6.0], [16.7, 6.0], [16.8, 6.0], [16.9, 6.0], [17.0, 7.0], [17.1, 7.0], [17.2, 7.0], [17.3, 7.0], [17.4, 7.0], [17.5, 7.0], [17.6, 7.0], [17.7, 9.0], [17.8, 9.0], [17.9, 9.0], [18.0, 11.0], [18.1, 11.0], [18.2, 11.0], [18.3, 11.0], [18.4, 17.0], [18.5, 17.0], [18.6, 17.0], [18.7, 67.0], [18.8, 67.0], [18.9, 67.0], [19.0, 119.0], [19.1, 119.0], [19.2, 119.0], [19.3, 119.0], [19.4, 120.0], [19.5, 120.0], [19.6, 120.0], [19.7, 122.0], [19.8, 122.0], [19.9, 122.0], [20.0, 132.0], [20.1, 132.0], [20.2, 132.0], [20.3, 132.0], [20.4, 136.0], [20.5, 136.0], [20.6, 136.0], [20.7, 137.0], [20.8, 137.0], [20.9, 137.0], [21.0, 144.0], [21.1, 144.0], [21.2, 144.0], [21.3, 144.0], [21.4, 146.0], [21.5, 146.0], [21.6, 146.0], [21.7, 149.0], [21.8, 149.0], [21.9, 149.0], [22.0, 155.0], [22.1, 155.0], [22.2, 155.0], [22.3, 155.0], [22.4, 157.0], [22.5, 157.0], [22.6, 157.0], [22.7, 159.0], [22.8, 159.0], [22.9, 159.0], [23.0, 166.0], [23.1, 166.0], [23.2, 166.0], [23.3, 166.0], [23.4, 174.0], [23.5, 174.0], [23.6, 174.0], [23.7, 176.0], [23.8, 176.0], [23.9, 176.0], [24.0, 179.0], [24.1, 179.0], [24.2, 179.0], [24.3, 179.0], [24.4, 185.0], [24.5, 185.0], [24.6, 185.0], [24.7, 185.0], [24.8, 185.0], [24.9, 185.0], [25.0, 190.0], [25.1, 190.0], [25.2, 190.0], [25.3, 190.0], [25.4, 193.0], [25.5, 193.0], [25.6, 193.0], [25.7, 197.0], [25.8, 197.0], [25.9, 197.0], [26.0, 210.0], [26.1, 210.0], [26.2, 210.0], [26.3, 210.0], [26.4, 219.0], [26.5, 219.0], [26.6, 219.0], [26.7, 228.0], [26.8, 228.0], [26.9, 228.0], [27.0, 236.0], [27.1, 236.0], [27.2, 236.0], [27.3, 236.0], [27.4, 247.0], [27.5, 247.0], [27.6, 247.0], [27.7, 252.0], [27.8, 252.0], [27.9, 252.0], [28.0, 259.0], [28.1, 259.0], [28.2, 259.0], [28.3, 259.0], [28.4, 275.0], [28.5, 275.0], [28.6, 275.0], [28.7, 278.0], [28.8, 278.0], [28.9, 278.0], [29.0, 285.0], [29.1, 285.0], [29.2, 285.0], [29.3, 285.0], [29.4, 286.0], [29.5, 286.0], [29.6, 286.0], [29.7, 297.0], [29.8, 297.0], [29.9, 297.0], [30.0, 308.0], [30.1, 308.0], [30.2, 308.0], [30.3, 308.0], [30.4, 313.0], [30.5, 313.0], [30.6, 313.0], [30.7, 315.0], [30.8, 315.0], [30.9, 315.0], [31.0, 321.0], [31.1, 321.0], [31.2, 321.0], [31.3, 321.0], [31.4, 323.0], [31.5, 323.0], [31.6, 323.0], [31.7, 332.0], [31.8, 332.0], [31.9, 332.0], [32.0, 335.0], [32.1, 335.0], [32.2, 335.0], [32.3, 335.0], [32.4, 339.0], [32.5, 339.0], [32.6, 339.0], [32.7, 339.0], [32.8, 339.0], [32.9, 339.0], [33.0, 342.0], [33.1, 342.0], [33.2, 342.0], [33.3, 342.0], [33.4, 355.0], [33.5, 355.0], [33.6, 355.0], [33.7, 357.0], [33.8, 357.0], [33.9, 357.0], [34.0, 357.0], [34.1, 357.0], [34.2, 357.0], [34.3, 357.0], [34.4, 366.0], [34.5, 366.0], [34.6, 366.0], [34.7, 367.0], [34.8, 367.0], [34.9, 367.0], [35.0, 370.0], [35.1, 370.0], [35.2, 370.0], [35.3, 370.0], [35.4, 374.0], [35.5, 374.0], [35.6, 374.0], [35.7, 375.0], [35.8, 375.0], [35.9, 375.0], [36.0, 378.0], [36.1, 378.0], [36.2, 378.0], [36.3, 378.0], [36.4, 379.0], [36.5, 379.0], [36.6, 379.0], [36.7, 387.0], [36.8, 387.0], [36.9, 387.0], [37.0, 387.0], [37.1, 387.0], [37.2, 387.0], [37.3, 387.0], [37.4, 389.0], [37.5, 389.0], [37.6, 389.0], [37.7, 397.0], [37.8, 397.0], [37.9, 397.0], [38.0, 403.0], [38.1, 403.0], [38.2, 403.0], [38.3, 403.0], [38.4, 404.0], [38.5, 404.0], [38.6, 404.0], [38.7, 411.0], [38.8, 411.0], [38.9, 411.0], [39.0, 413.0], [39.1, 413.0], [39.2, 413.0], [39.3, 413.0], [39.4, 416.0], [39.5, 416.0], [39.6, 416.0], [39.7, 430.0], [39.8, 430.0], [39.9, 430.0], [40.0, 432.0], [40.1, 432.0], [40.2, 432.0], [40.3, 432.0], [40.4, 439.0], [40.5, 439.0], [40.6, 439.0], [40.7, 444.0], [40.8, 444.0], [40.9, 444.0], [41.0, 444.0], [41.1, 444.0], [41.2, 444.0], [41.3, 444.0], [41.4, 446.0], [41.5, 446.0], [41.6, 446.0], [41.7, 450.0], [41.8, 450.0], [41.9, 450.0], [42.0, 452.0], [42.1, 452.0], [42.2, 452.0], [42.3, 452.0], [42.4, 455.0], [42.5, 455.0], [42.6, 455.0], [42.7, 463.0], [42.8, 463.0], [42.9, 463.0], [43.0, 470.0], [43.1, 470.0], [43.2, 470.0], [43.3, 470.0], [43.4, 472.0], [43.5, 472.0], [43.6, 472.0], [43.7, 482.0], [43.8, 482.0], [43.9, 482.0], [44.0, 482.0], [44.1, 483.0], [44.2, 483.0], [44.3, 483.0], [44.4, 488.0], [44.5, 488.0], [44.6, 488.0], [44.7, 503.0], [44.8, 503.0], [44.9, 503.0], [45.0, 503.0], [45.1, 513.0], [45.2, 513.0], [45.3, 513.0], [45.4, 515.0], [45.5, 515.0], [45.6, 515.0], [45.7, 518.0], [45.8, 518.0], [45.9, 518.0], [46.0, 518.0], [46.1, 520.0], [46.2, 520.0], [46.3, 520.0], [46.4, 522.0], [46.5, 522.0], [46.6, 522.0], [46.7, 523.0], [46.8, 523.0], [46.9, 523.0], [47.0, 523.0], [47.1, 533.0], [47.2, 533.0], [47.3, 533.0], [47.4, 541.0], [47.5, 541.0], [47.6, 541.0], [47.7, 544.0], [47.8, 544.0], [47.9, 544.0], [48.0, 544.0], [48.1, 554.0], [48.2, 554.0], [48.3, 554.0], [48.4, 554.0], [48.5, 554.0], [48.6, 554.0], [48.7, 561.0], [48.8, 561.0], [48.9, 561.0], [49.0, 561.0], [49.1, 563.0], [49.2, 563.0], [49.3, 563.0], [49.4, 576.0], [49.5, 576.0], [49.6, 576.0], [49.7, 582.0], [49.8, 582.0], [49.9, 582.0], [50.0, 582.0], [50.1, 588.0], [50.2, 588.0], [50.3, 588.0], [50.4, 590.0], [50.5, 590.0], [50.6, 590.0], [50.7, 590.0], [50.8, 590.0], [50.9, 590.0], [51.0, 590.0], [51.1, 607.0], [51.2, 607.0], [51.3, 607.0], [51.4, 609.0], [51.5, 609.0], [51.6, 609.0], [51.7, 616.0], [51.8, 616.0], [51.9, 616.0], [52.0, 616.0], [52.1, 618.0], [52.2, 618.0], [52.3, 618.0], [52.4, 620.0], [52.5, 620.0], [52.6, 620.0], [52.7, 626.0], [52.8, 626.0], [52.9, 626.0], [53.0, 626.0], [53.1, 630.0], [53.2, 630.0], [53.3, 630.0], [53.4, 637.0], [53.5, 637.0], [53.6, 637.0], [53.7, 638.0], [53.8, 638.0], [53.9, 638.0], [54.0, 638.0], [54.1, 646.0], [54.2, 646.0], [54.3, 646.0], [54.4, 654.0], [54.5, 654.0], [54.6, 654.0], [54.7, 656.0], [54.8, 656.0], [54.9, 656.0], [55.0, 656.0], [55.1, 664.0], [55.2, 664.0], [55.3, 664.0], [55.4, 666.0], [55.5, 666.0], [55.6, 666.0], [55.7, 669.0], [55.8, 669.0], [55.9, 669.0], [56.0, 669.0], [56.1, 669.0], [56.2, 669.0], [56.3, 669.0], [56.4, 671.0], [56.5, 671.0], [56.6, 671.0], [56.7, 683.0], [56.8, 683.0], [56.9, 683.0], [57.0, 683.0], [57.1, 687.0], [57.2, 687.0], [57.3, 687.0], [57.4, 688.0], [57.5, 688.0], [57.6, 688.0], [57.7, 695.0], [57.8, 695.0], [57.9, 695.0], [58.0, 695.0], [58.1, 697.0], [58.2, 697.0], [58.3, 697.0], [58.4, 700.0], [58.5, 700.0], [58.6, 700.0], [58.7, 703.0], [58.8, 703.0], [58.9, 703.0], [59.0, 703.0], [59.1, 704.0], [59.2, 704.0], [59.3, 704.0], [59.4, 709.0], [59.5, 709.0], [59.6, 709.0], [59.7, 712.0], [59.8, 712.0], [59.9, 712.0], [60.0, 712.0], [60.1, 719.0], [60.2, 719.0], [60.3, 719.0], [60.4, 727.0], [60.5, 727.0], [60.6, 727.0], [60.7, 729.0], [60.8, 729.0], [60.9, 729.0], [61.0, 729.0], [61.1, 732.0], [61.2, 732.0], [61.3, 732.0], [61.4, 732.0], [61.5, 732.0], [61.6, 732.0], [61.7, 740.0], [61.8, 740.0], [61.9, 740.0], [62.0, 740.0], [62.1, 741.0], [62.2, 741.0], [62.3, 741.0], [62.4, 751.0], [62.5, 751.0], [62.6, 751.0], [62.7, 752.0], [62.8, 752.0], [62.9, 752.0], [63.0, 752.0], [63.1, 756.0], [63.2, 756.0], [63.3, 756.0], [63.4, 763.0], [63.5, 763.0], [63.6, 763.0], [63.7, 764.0], [63.8, 764.0], [63.9, 764.0], [64.0, 764.0], [64.1, 770.0], [64.2, 770.0], [64.3, 770.0], [64.4, 770.0], [64.5, 770.0], [64.6, 770.0], [64.7, 777.0], [64.8, 777.0], [64.9, 777.0], [65.0, 777.0], [65.1, 785.0], [65.2, 785.0], [65.3, 785.0], [65.4, 787.0], [65.5, 787.0], [65.6, 787.0], [65.7, 788.0], [65.8, 788.0], [65.9, 788.0], [66.0, 788.0], [66.1, 791.0], [66.2, 791.0], [66.3, 791.0], [66.4, 792.0], [66.5, 792.0], [66.6, 792.0], [66.7, 792.0], [66.8, 792.0], [66.9, 792.0], [67.0, 792.0], [67.1, 806.0], [67.2, 806.0], [67.3, 806.0], [67.4, 807.0], [67.5, 807.0], [67.6, 807.0], [67.7, 808.0], [67.8, 808.0], [67.9, 808.0], [68.0, 808.0], [68.1, 811.0], [68.2, 811.0], [68.3, 811.0], [68.4, 828.0], [68.5, 828.0], [68.6, 828.0], [68.7, 829.0], [68.8, 829.0], [68.9, 829.0], [69.0, 829.0], [69.1, 831.0], [69.2, 831.0], [69.3, 831.0], [69.4, 834.0], [69.5, 834.0], [69.6, 834.0], [69.7, 847.0], [69.8, 847.0], [69.9, 847.0], [70.0, 847.0], [70.1, 850.0], [70.2, 850.0], [70.3, 850.0], [70.4, 859.0], [70.5, 859.0], [70.6, 859.0], [70.7, 859.0], [70.8, 859.0], [70.9, 859.0], [71.0, 859.0], [71.1, 861.0], [71.2, 861.0], [71.3, 861.0], [71.4, 863.0], [71.5, 863.0], [71.6, 863.0], [71.7, 864.0], [71.8, 864.0], [71.9, 864.0], [72.0, 864.0], [72.1, 876.0], [72.2, 876.0], [72.3, 876.0], [72.4, 876.0], [72.5, 876.0], [72.6, 876.0], [72.7, 876.0], [72.8, 876.0], [72.9, 876.0], [73.0, 876.0], [73.1, 893.0], [73.2, 893.0], [73.3, 893.0], [73.4, 905.0], [73.5, 905.0], [73.6, 905.0], [73.7, 905.0], [73.8, 905.0], [73.9, 905.0], [74.0, 905.0], [74.1, 907.0], [74.2, 907.0], [74.3, 907.0], [74.4, 919.0], [74.5, 919.0], [74.6, 919.0], [74.7, 929.0], [74.8, 929.0], [74.9, 929.0], [75.0, 929.0], [75.1, 939.0], [75.2, 939.0], [75.3, 939.0], [75.4, 940.0], [75.5, 940.0], [75.6, 940.0], [75.7, 947.0], [75.8, 947.0], [75.9, 947.0], [76.0, 947.0], [76.1, 965.0], [76.2, 965.0], [76.3, 965.0], [76.4, 968.0], [76.5, 968.0], [76.6, 968.0], [76.7, 970.0], [76.8, 970.0], [76.9, 970.0], [77.0, 970.0], [77.1, 970.0], [77.2, 970.0], [77.3, 970.0], [77.4, 973.0], [77.5, 973.0], [77.6, 973.0], [77.7, 983.0], [77.8, 983.0], [77.9, 983.0], [78.0, 987.0], [78.1, 987.0], [78.2, 987.0], [78.3, 987.0], [78.4, 993.0], [78.5, 993.0], [78.6, 993.0], [78.7, 999.0], [78.8, 999.0], [78.9, 999.0], [79.0, 1004.0], [79.1, 1004.0], [79.2, 1004.0], [79.3, 1004.0], [79.4, 1006.0], [79.5, 1006.0], [79.6, 1006.0], [79.7, 1010.0], [79.8, 1010.0], [79.9, 1010.0], [80.0, 1013.0], [80.1, 1013.0], [80.2, 1013.0], [80.3, 1013.0], [80.4, 1017.0], [80.5, 1017.0], [80.6, 1017.0], [80.7, 1019.0], [80.8, 1019.0], [80.9, 1019.0], [81.0, 1028.0], [81.1, 1028.0], [81.2, 1028.0], [81.3, 1028.0], [81.4, 1034.0], [81.5, 1034.0], [81.6, 1034.0], [81.7, 1035.0], [81.8, 1035.0], [81.9, 1035.0], [82.0, 1045.0], [82.1, 1045.0], [82.2, 1045.0], [82.3, 1045.0], [82.4, 1049.0], [82.5, 1049.0], [82.6, 1049.0], [82.7, 1051.0], [82.8, 1051.0], [82.9, 1051.0], [83.0, 1051.0], [83.1, 1051.0], [83.2, 1051.0], [83.3, 1051.0], [83.4, 1055.0], [83.5, 1055.0], [83.6, 1055.0], [83.7, 1058.0], [83.8, 1058.0], [83.9, 1058.0], [84.0, 1060.0], [84.1, 1060.0], [84.2, 1060.0], [84.3, 1060.0], [84.4, 1060.0], [84.5, 1060.0], [84.6, 1060.0], [84.7, 1062.0], [84.8, 1062.0], [84.9, 1062.0], [85.0, 1071.0], [85.1, 1071.0], [85.2, 1071.0], [85.3, 1071.0], [85.4, 1071.0], [85.5, 1071.0], [85.6, 1071.0], [85.7, 1074.0], [85.8, 1074.0], [85.9, 1074.0], [86.0, 1086.0], [86.1, 1086.0], [86.2, 1086.0], [86.3, 1086.0], [86.4, 1096.0], [86.5, 1096.0], [86.6, 1096.0], [86.7, 1098.0], [86.8, 1098.0], [86.9, 1098.0], [87.0, 1099.0], [87.1, 1099.0], [87.2, 1099.0], [87.3, 1099.0], [87.4, 1102.0], [87.5, 1102.0], [87.6, 1102.0], [87.7, 1103.0], [87.8, 1103.0], [87.9, 1103.0], [88.0, 1112.0], [88.1, 1112.0], [88.2, 1112.0], [88.3, 1112.0], [88.4, 1114.0], [88.5, 1114.0], [88.6, 1114.0], [88.7, 1118.0], [88.8, 1118.0], [88.9, 1118.0], [89.0, 1129.0], [89.1, 1129.0], [89.2, 1129.0], [89.3, 1129.0], [89.4, 1129.0], [89.5, 1129.0], [89.6, 1129.0], [89.7, 1132.0], [89.8, 1132.0], [89.9, 1132.0], [90.0, 1133.0], [90.1, 1133.0], [90.2, 1133.0], [90.3, 1133.0], [90.4, 1136.0], [90.5, 1136.0], [90.6, 1136.0], [90.7, 1139.0], [90.8, 1139.0], [90.9, 1139.0], [91.0, 1142.0], [91.1, 1142.0], [91.2, 1142.0], [91.3, 1142.0], [91.4, 1145.0], [91.5, 1145.0], [91.6, 1145.0], [91.7, 1145.0], [91.8, 1145.0], [91.9, 1145.0], [92.0, 1146.0], [92.1, 1146.0], [92.2, 1146.0], [92.3, 1146.0], [92.4, 1146.0], [92.5, 1146.0], [92.6, 1146.0], [92.7, 1162.0], [92.8, 1162.0], [92.9, 1162.0], [93.0, 1169.0], [93.1, 1169.0], [93.2, 1169.0], [93.3, 1169.0], [93.4, 1183.0], [93.5, 1183.0], [93.6, 1183.0], [93.7, 1190.0], [93.8, 1190.0], [93.9, 1190.0], [94.0, 1193.0], [94.1, 1193.0], [94.2, 1193.0], [94.3, 1193.0], [94.4, 1202.0], [94.5, 1202.0], [94.6, 1202.0], [94.7, 1213.0], [94.8, 1213.0], [94.9, 1213.0], [95.0, 1231.0], [95.1, 1231.0], [95.2, 1231.0], [95.3, 1231.0], [95.4, 1240.0], [95.5, 1240.0], [95.6, 1240.0], [95.7, 1252.0], [95.8, 1252.0], [95.9, 1252.0], [96.0, 1284.0], [96.1, 1284.0], [96.2, 1284.0], [96.3, 1284.0], [96.4, 1286.0], [96.5, 1286.0], [96.6, 1286.0], [96.7, 1286.0], [96.8, 1286.0], [96.9, 1286.0], [97.0, 1312.0], [97.1, 1312.0], [97.2, 1312.0], [97.3, 1312.0], [97.4, 1312.0], [97.5, 1312.0], [97.6, 1312.0], [97.7, 1313.0], [97.8, 1313.0], [97.9, 1313.0], [98.0, 1320.0], [98.1, 1320.0], [98.2, 1320.0], [98.3, 1320.0], [98.4, 1320.0], [98.5, 1320.0], [98.6, 1320.0], [98.7, 1321.0], [98.8, 1321.0], [98.9, 1321.0], [99.0, 1323.0], [99.1, 1323.0], [99.2, 1323.0], [99.3, 1323.0], [99.4, 1341.0], [99.5, 1341.0], [99.6, 1341.0], [99.7, 1385.0], [99.8, 1385.0], [99.9, 1385.0]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 8.0, "minX": 0.0, "maxY": 57.0, "series": [{"data": [[0.0, 57.0], [600.0, 22.0], [700.0, 26.0], [800.0, 19.0], [200.0, 12.0], [900.0, 17.0], [1000.0, 25.0], [1100.0, 21.0], [1200.0, 8.0], [300.0, 24.0], [1300.0, 9.0], [100.0, 21.0], [400.0, 20.0], [500.0, 19.0]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 63.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 166.0, "series": [{"data": [[0.0, 63.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 166.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 71.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 19.636666666666688, "minX": 1.76401986E12, "maxY": 19.636666666666688, "series": [{"data": [[1.76401986E12, 19.636666666666688]], "isOverall": false, "label": "Load Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401986E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 3.0, "minX": 4.0, "maxY": 1217.25, "series": [{"data": [[33.0, 5.0], [34.0, 597.0], [36.0, 155.0], [37.0, 1091.2857142857142], [4.0, 1217.25], [5.0, 264.6666666666667], [6.0, 208.24999999999997], [7.0, 458.33333333333337], [8.0, 478.8], [9.0, 606.7777777777778], [10.0, 560.8888888888889], [11.0, 659.3333333333334], [12.0, 587.6666666666666], [13.0, 618.0], [14.0, 3.0], [15.0, 643.5625000000001], [16.0, 410.5833333333333], [17.0, 473.42857142857144], [18.0, 525.2857142857142], [19.0, 317.5], [20.0, 379.8888888888889], [21.0, 504.2500000000001], [22.0, 646.3809523809524], [23.0, 624.3333333333333], [24.0, 257.16666666666663], [25.0, 660.3333333333334], [26.0, 359.6], [27.0, 483.6875], [28.0, 302.83333333333337], [29.0, 803.3181818181819], [30.0, 685.7272727272727]], "isOverall": false, "label": "Add Course", "isController": false}, {"data": [[19.63, 575.9299999999994]], "isOverall": false, "label": "Add Course-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 37.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 914.25, "minX": 1.76401986E12, "maxY": 1660.6333333333334, "series": [{"data": [[1.76401986E12, 914.25]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.76401986E12, 1660.6333333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401986E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 575.9299999999994, "minX": 1.76401986E12, "maxY": 575.9299999999994, "series": [{"data": [[1.76401986E12, 575.9299999999994]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401986E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 575.61, "minX": 1.76401986E12, "maxY": 575.61, "series": [{"data": [[1.76401986E12, 575.61]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401986E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 2.286666666666665, "minX": 1.76401986E12, "maxY": 2.286666666666665, "series": [{"data": [[1.76401986E12, 2.286666666666665]], "isOverall": false, "label": "Add Course", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401986E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 144.0, "minX": 1.76401986E12, "maxY": 1385.0, "series": [{"data": [[1.76401986E12, 1385.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.76401986E12, 144.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.76401986E12, 1146.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.76401986E12, 1335.6]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.76401986E12, 740.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.76401986E12, 1285.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401986E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 3.0, "minX": 4.0, "maxY": 1177.5, "series": [{"data": [[33.0, 727.0], [4.0, 1177.5], [35.0, 700.0], [34.0, 731.5], [38.0, 968.0], [21.0, 719.0], [29.0, 687.0], [30.0, 729.0], [31.0, 703.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[33.0, 5.0], [35.0, 4.0], [34.0, 4.5], [38.0, 5.0], [5.0, 7.0], [7.0, 3.0], [29.0, 6.0], [30.0, 4.0], [31.0, 6.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 38.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 3.0, "minX": 4.0, "maxY": 1177.5, "series": [{"data": [[33.0, 727.0], [4.0, 1177.5], [35.0, 700.0], [34.0, 731.0], [38.0, 968.0], [21.0, 719.0], [29.0, 686.0], [30.0, 729.0], [31.0, 702.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[33.0, 5.0], [35.0, 4.0], [34.0, 4.0], [38.0, 4.0], [5.0, 7.0], [7.0, 3.0], [29.0, 6.0], [30.0, 4.0], [31.0, 5.5]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 38.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 5.0, "minX": 1.76401986E12, "maxY": 5.0, "series": [{"data": [[1.76401986E12, 5.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401986E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.23333333333333334, "minX": 1.76401986E12, "maxY": 3.816666666666667, "series": [{"data": [[1.76401986E12, 3.816666666666667]], "isOverall": false, "label": "201", "isController": false}, {"data": [[1.76401986E12, 0.95]], "isOverall": false, "label": "400", "isController": false}, {"data": [[1.76401986E12, 0.23333333333333334]], "isOverall": false, "label": "500", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76401986E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 1.1833333333333333, "minX": 1.76401986E12, "maxY": 3.816666666666667, "series": [{"data": [[1.76401986E12, 1.1833333333333333]], "isOverall": false, "label": "Add Course-failure", "isController": false}, {"data": [[1.76401986E12, 3.816666666666667]], "isOverall": false, "label": "Add Course-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401986E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 1.1833333333333333, "minX": 1.76401986E12, "maxY": 3.816666666666667, "series": [{"data": [[1.76401986E12, 3.816666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.76401986E12, 1.1833333333333333]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76401986E12, "title": "Total Transactions Per Second"}},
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


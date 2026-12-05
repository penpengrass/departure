import { NewAllLastShow, Bansenshow } from "./module/firstDisplayEdit";
import { getStationConfig } from "./main";
var config = getStationConfig(window.station, Indexfile);
if (config && config.onRender) config.onRender();
Bansenshow();
NewAllLastShow();

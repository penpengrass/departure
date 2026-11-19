import { trainTables, plainTrainTables } from "../types/trainTable";
import { StationConfig } from "../types/station";
import { getStationConfig } from "../main";
import { LineCopy } from "./firstTableEdit";

//console.log(Dtype);
//詳細表示
//出発駅または行先駅が配列内(外側)に含まれているかどうかを判定する(無ければ-1)
export function StationInLine(station: string, TypeLine: any, startDtypenumber: number) {
    //console.log(startDtypenumber);
    //console.log(TypeLine.length);
    //console.log(TypeLine);
    for (var p = startDtypenumber; p < TypeLine.length; p++) {
        //console.log("startDtypenumber=" + startDtypenumber);
        //console.log(TypeLine);
        for (var q = 0; q < TypeLine[p].length; q++) {
            //console.log(TypeLine[p][q] + "が" + station + "と同じかどうか");
            if (TypeLine[p][q] == station) {
                //console.log('StationInLineの結果外側の' + p);
                return p;
            }
        }
    }
    //console.log(-1);
    return -1;
}
//引数1つ目に路線の種別の配列，3つ目は空でいい
export function DetailDecide(Type_Line: any, tableIndex: number, trainIndex: number, Sentence: string, distance: string, config?: StationConfig) {
    //前にDtypeが別の配列に移行していた場合戻す
    //console.log("Dtype[tableIndex]=" + Dtype[tableIndex]);
    config = getStationConfig(window.station, Indexfile);
    const _Destination = Des[tableIndex][trainIndex];
    //var _Dtype = config ? config.dtype : Dtype;
    //console.log(Dtype);
    //console.log(config?.dtype ?? Dtype)
    //console.log(config ? config.dtype : Dtype)
    var _Dtype = LineCopy(config?.dtype ?? Dtype);
    //Dtype[tableIndex] = Dtype[tableIndex] - DtypePlusCount;
    //DtypePlusCount = 0;
    //書き換え終わり
    //配列内の駅探索
    let DLine_in = 0;
    let Dflag = 0;//行先が違う配列の場合に使いたい
    console.log(_Dtype);
    //北海道(index8.php)はDtypeの警告OK
    if (_Dtype.length != Tablenum) {
        console.warn('Dtypeが正しく定義されていません');
    }
    /*console.log(tableIndex);
    console.log(Dtype);
    console.log(Dtype[tableIndex]);*/
    console.log(Type_Line);
    //console.log(StationInLine(stationN, Type_Line, Dtype[tableIndex]));
    while (Sentence == '' && _Dtype[tableIndex] < 10 && Dflag < 200) {
        DLine_in = 0;
        //console.log("tableIndex=" + tableIndex);
        //console.log(StationInLine(stationN, Type_Line, Dtype[tableIndex]));
        Dflag++;
        //console.log(Dflag);
        if (StationInLine(stationN, Type_Line, _Dtype[tableIndex]) == -1) {
            console.log("DetailDecideで出発駅がない(外側)" + stationN + _Destination);
            if (_Dtype[tableIndex] > Type_Line.length) {
                console.log("詳細表示は書けない");
                break;
            } else {
                console.log("出発駅がないのでDtypeをプラスする");
                _Dtype[tableIndex]++;
                //DtypePlusCount++;
                continue;
            }
        } else {
            //console.log("関数の結果出発駅が何番目の配列か=" + StationInLine(stationN, Type_Line, _Dtype[tableIndex]));
        }
        //出発駅が配列部分に出てくるまでwhileを繰り返す
        //console.log(Dtype[tableIndex] + ':' + tableIndex);
        //DtypePlusCount += StationInLine(stationN, Type_Line, _Dtype[tableIndex]) - _Dtype[tableIndex];
        _Dtype[tableIndex] = StationInLine(stationN, Type_Line, _Dtype[tableIndex]);
        while (stationN != Type_Line[_Dtype[tableIndex]][DLine_in] && DLine_in < 50) {
            //console.log("出発駅を検索:" + Type_Line[_Dtype[tableIndex]][DLine_in] + ":" + DLine_in);
            DLine_in++;
            if (Type_Line[_Dtype[tableIndex]].length <= DLine_in) {//配列内に出発駅がない場合
                console.log("DetailDecideで出発駅がない(内側)" + stationN);
                break;
            }
        }
        //console.log("出発駅仮確定 出発駅=" + Type_Line[_Dtype[tableIndex]][DLine_in] + ":DLine_in=" + DLine_in);
        DLine_in++;
        while (Type_Line[_Dtype[tableIndex]][DLine_in - 1] != "以遠各駅" && !Type_Line[_Dtype[tableIndex]][DLine_in - 1].includes("から各駅") && Type_Line[_Dtype[tableIndex]][DLine_in] !== _Destination && Dflag < 200) {
            Sentence += Type_Line[_Dtype[tableIndex]][DLine_in] + distance;
            DLine_in++;
            //console.log(Des[tableIndex][trainIndex] + "が" + Type_Line + "の中に含まれているか " + _Dtype[tableIndex]);
            if (StationInLine(_Destination, Type_Line, _Dtype[tableIndex]) == -1) {
                //console.log("DetailDecide後半で例外a:" + Type_Line.length + ":" + Des);
            } else {
                //console.log("DetailDecide後半で例外なし:" + Type_Line.length + ":" + Des);
            }
            if (Type_Line[_Dtype[tableIndex]].length <= DLine_in) {//配列内に終着駅がない場合(以遠を除く)      
                Sentence = '';//ここに分岐している場合を記述
                console.log("DetailDecideで終着駅がないのでDtypeプラス:" + Type_Line[_Dtype[tableIndex]].length + ":" + _Dtype[tableIndex]);
                _Dtype[tableIndex]++;
                //console.log("Dtypeの結果" + Dtype[tableIndex]);
                //DtypePlusCount++;
                Dflag++;
                break;
            }
        }
        //console.log(Sentence);
    }
    //Dtype1-=Dflag;
    //console.log("local:"+Type);
    return Sentence;
}
//document.getElementById('TDetail').textContent = DetailDecide(Nexpress[1],express);
let AType = "";
var DetailLine = '';
//3つまとめて種別に案内を対応させる　変える余地ありそう(種別ごとに関数を作るとか)
export function FDetail(Uobj: any, td: number, tr: number, distance: string) {
    const _Type = Type[td][tr];
    const _Number = Dtype[td];
    if (_Type == '') {
        DetailLine = '';
    } else if (_Type.includes(Uobj.Typea.type)) {
        DetailLine = DetailDecide(Uobj.Typea.detail, td, tr, AType, distance);//特急
    } else if (_Type.startsWith(Uobj.Typeb.type)) {
        DetailLine = DetailDecide(Uobj.Typeb.detail, td, tr, AType, distance);;//快急
    } else if (_Type.startsWith(Uobj.Typec.type)) {
        DetailLine = DetailDecide(Uobj.Typec.detail, td, tr, AType, distance);
    } else if (_Type.startsWith(Uobj.Typed.type)) {
        DetailLine = DetailDecide(Uobj.Typed.detail, td, tr, AType, distance)
    } else if (_Type.startsWith(Uobj.Typee.type)) {
        DetailLine = DetailDecide(Uobj.Typee.detail, td, tr, AType, distance);
    } else if (_Type.startsWith(Uobj.Typef.type)) {
        if (Uobj.Typef.type != '普通' && Uobj.Typef.type != '各駅停車') {
            DetailLine = DetailDecide(Uobj.Typef.detail, td, tr, AType, distance);
        } else {
            DetailLine = "各駅にとまります";
        }
    } else if (_Type.startsWith(Uobj.Typelocal.type)) {
        DetailLine = "各駅にとまります";
    } else {
        DetailLine = "";
    }
    //console.log(DetailLine + 'td=' + td + 'tr=' + tr);
    //console.log(Detail);
    //Detail[td][tr] = DetailLine;
    //document.getElementById(TType).textContent = Detail[td][tr];
    //document.getElementById('TDetail' + (td + 1) + '' + (tr + 1)).textContent = DetailLine;
    //Detail[td][tr] = DetailLine;
    trainTables[td].trains[tr].stops = DetailLine;
    LastLetterRemove(td, tr, '・')
    //console.log(Detail);
    //console.log(td + ":" + tr);
    //console.log(Detail[td][tr]);
    //console.log(document.getElementById(TType));
    //console.log('----' + (td + 1) + '番目の表の' + (tr + 1) + '番目に発車するFDetail関数終了----');
    //console.log("Dtypeがプラスされた回数" + DtypePlusCount);
    //Dtype[td_detail] = Dtype[td_detail] - DtypePlusCount;
    //DtypePlusCount = 0;
    //console.log(Dtype[td_detail]);
    if (Indexfile == 'index7.php') {
        return DetailLine;
    }
}
export function DetailShow(companyObject: any, distance: string, LLength = Tablenum) {
    console.log("---ここから1個目の表の詳細表示----");
    for (var td = 0; td < LLength; td++) {
        console.log(DetailLength[td]);
        for (var tr = 0; tr < DetailLength[td]; tr++) {
            FDetail(companyObject, td, tr, distance);
            console.log("-------" + (td + 1) + "個目の表の" + (tr + 1) + "番目の詳細表示完了-------");
        }
        console.log("---" + (td + 1) + "個目の表の詳細表示終わり,ここから" + (td + 2) + "個目の表の詳細表示----");
        //td_detail++;
    }
}
export function NewDetailShow(companyObject: any, distance: string, LLength = Tablenum) {
    console.log("---ここから1個目の表の詳細表示----");
    for (var td = 0; td < LLength; td++) {
        console.log(DetailLength[td]);
        for (var tr = 0; tr < DetailLength[td]; tr++) {
            FDetail(companyObject, td, tr, distance);
            console.log("-------" + (td + 1) + "個目の表の" + (tr + 1) + "番目の詳細表示完了-------");
        }
        console.log("---" + (td + 1) + "個目の表の詳細表示終わり,ここから" + (td + 2) + "個目の表の詳細表示----");
        //td_detail++;
    }
}
export function doallDetailShow(BannerLength = 1, LLength = Tablenum) {
    for (var td = 0; td < LLength; td++) {
        for (var tr = 0; tr < DetailLength[td]; tr++) {
            LastLetterRemove(td, tr, '・');
            document.getElementById('TDetail' + (td + 1) + '' + (tr + 1))!.textContent = trainTables[td].trains[tr]?.stops ?? "";
            //document.getElementById('TDetail' + (td + 1) + '' + (tr + 1))!.textContent = Detail[td][tr];
            DetailBanner(td, tr, BannerLength);
        }
    }
}
//停車駅表示に改行を入れるかどうかの判定
type BannerMessage = | { kind: "single"; text: string } | { kind: "split"; firstHalf: string; lastHalf: string };
function DetailLineBreak(stopsMessage: string, letter: number, point: string): BannerMessage {
    const targetIndex = stopsMessage.indexOf(point, letter);
    if (targetIndex < 0) {
        return { kind: "single", text: stopsMessage };
    }

    const firstHalf = stopsMessage.substring(0, targetIndex);
    const lastHalf = stopsMessage.substring(targetIndex + point.length);

    if (firstHalf === "") {
        return { kind: "single", text: lastHalf };
    }

    return { kind: "split", firstHalf, lastHalf };
}
//詳細表示をバナー表示にするかどうかの判定
export function DetailBanner(td: number, tr: number, letterLimit: number, tag = 'TDetail') {
    const LDetail = document.getElementById(tag + (td + 1) + (tr + 1));
    const _Detail = trainTables[td].trains[tr].stops ?? "";
    if (_Detail.length < letterLimit) {
        LDetail!.classList.remove("news-banner__content");
    } else {
        if (_Detail.length < 48 && Indexfile == "index2.php") {
            LDetail!.classList.remove("news-banner__content");
            const bannerMessage = DetailLineBreak(_Detail, letterLimit, " ");
            if (bannerMessage.kind == "single") LDetail!.innerHTML = bannerMessage.text;
            else if (bannerMessage.kind == "split") {
                LDetail!.innerHTML = bannerMessage.firstHalf;
                document.getElementById("TDetailD" + (td + 1) + (tr + 1))!.textContent = bannerMessage.lastHalf;
            }
        }
    }
    if (Indexfile == 'index4_S2.php') {
        const bannerMessage = DetailLineBreak(_Detail, letterLimit, " ");
        if (bannerMessage.kind == "single") LDetail!.innerHTML = bannerMessage.text + '<br>' + "　　";
        else if (bannerMessage.kind == "split") {
            LDetail!.innerHTML = bannerMessage.firstHalf + '<br>' + bannerMessage.lastHalf;
        }
    }
}
export function LastLetterRemove(td: number, tr: number, mark: string) {
    //console.log(Detail);
    var _Detail = trainTables[td].trains[tr].stops;
    if (_Detail != null && _Detail.slice(-1) == mark) {
        //console.log(tr + 'は読点で終わる');
        trainTables[td].trains[tr].stops = _Detail.slice(0, -1);

    }
}
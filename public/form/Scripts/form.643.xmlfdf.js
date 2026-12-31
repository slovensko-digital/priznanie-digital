function getElementsValXml(element) {
    return element.textContent || element.text || '';
}

var xml;
var stringBuilder;
// **************************************************
function createxmlfinal() {
    stringBuilder = new $.StringBuilder();
    stringBuilder.appendLine('<?xml version="1.0" encoding="utf-8"?>');

    stringBuilder.appendLine('<dokument>');
    // HLAVICKA zakladne info
    stringBuilder.appendLine('<hlavicka>');
    stringBuilder.appendLine('\t<dic>' + htmlEncode($('#cmbDic1').val()) + '</dic>');
    stringBuilder.appendLine('\t<datumNarodenia>' + htmlEncode($('#dtpDatumNarodenia2').val()) + '</datumNarodenia>');
    stringBuilder.appendLine('\t<typDP>');
    stringBuilder.appendLine('\t\t<rdp>' + (document.getElementById("rbDruhVykazuRiadny").checked ? '1' : '0') + '</rdp>');
    stringBuilder.appendLine('\t\t<odp>' + (document.getElementById("rbDruhVykazuOpravny").checked ? '1' : '0') + '</odp>');
    stringBuilder.appendLine('\t\t<ddp>' + (document.getElementById("rbDruhVykazuDodatocny").checked ? '1' : '0') + '</ddp>');
    stringBuilder.appendLine('\t</typDP>');
    stringBuilder.appendLine('\t<zdanovacieObdobie>');
    stringBuilder.appendLine('\t\t<rok>' + htmlEncode($('#cmbRok').val()) + '</rok>');
    stringBuilder.appendLine('\t\t<datumDDP>' + htmlEncode($('#dtpDatumDDP').val()) + '</datumDDP>');
    stringBuilder.appendLine('\t</zdanovacieObdobie>');
    stringBuilder.appendLine('\t<skNace>');
    stringBuilder.appendLine('\t\t<k1>' + htmlEncode($('#cmbSKNACE3').val()).substring(0, 2) + '</k1>');
    stringBuilder.appendLine('\t\t<k2>' + htmlEncode($('#cmbSKNACE3').val()).substring(2, 4) + '</k2>');
    stringBuilder.appendLine('\t\t<k3>' + htmlEncode($('#cmbSKNACE3').val()).substring(4, 5) + '</k3>');
    stringBuilder.appendLine('\t\t<cinnost>' + htmlEncode($('#cmbSKNACE3 option:selected').text()).substr(8).replace(/&nbsp;/gi, ' ').replace(/\u00a0/g, ' ') + '</cinnost>');
    stringBuilder.appendLine('\t</skNace>');

    // I. Oddiel
    stringBuilder.appendLine('\t<priezvisko>' + htmlEncode($('#tbPriezvisko4').val()) + '</priezvisko>');
    stringBuilder.appendLine('\t<meno>' + htmlEncode($('#tbMeno5').val()) + '</meno>');
    stringBuilder.appendLine('\t<titul>' + htmlEncode($('#tbTitul6').val()) + '</titul>');
    stringBuilder.appendLine('\t<titulZa>' + htmlEncode($('#tbTitul62').val()) + '</titulZa>');
    stringBuilder.appendLine('\t<adresaTrvPobytu>');
    stringBuilder.appendLine('\t\t<ulica>' + htmlEncode($('#tbUlica7').val()) + '</ulica>');
    stringBuilder.appendLine('\t\t<cislo>' + htmlEncode($('#tbCisloDomu8').val()) + '</cislo>');
    stringBuilder.appendLine('\t\t<psc>' + htmlEncode($('#tbPSC9').val()) + '</psc>');
    stringBuilder.appendLine('\t\t<obec>' + htmlEncode($('#tbObec10').val()) + '</obec>');
    stringBuilder.appendLine('\t\t<stat>' + htmlEncode($('#tbStat11').val()) + '</stat>');
    stringBuilder.appendLine('\t</adresaTrvPobytu>');
    stringBuilder.appendLine('\t<nerezident>');
    stringBuilder.appendLine('\t\t<nerezident>' + (document.getElementById("cbNerezident").checked ? '1' : '0') + '</nerezident>');
    stringBuilder.appendLine('\t\t<datumOd>' + htmlEncode($('#nerezidentOd').val()) + '</datumOd>');
    stringBuilder.appendLine('\t\t<datumDo>' + htmlEncode($('#nerezidentDo').val()) + '</datumDo>');
    stringBuilder.appendLine('\t\t<TIN>' + htmlEncode($('#TIN').val()) + '</TIN>');
    stringBuilder.appendLine('\t\t</nerezident>');
    stringBuilder.appendLine('\t<kontrolaPar2>' + (document.getElementById("cbPrepojenie").checked ? '1' : '0') + '</kontrolaPar2>');

    stringBuilder.appendLine('\t<adresaObvPobytu>');
    stringBuilder.appendLine('\t\t<ulica>' + htmlEncode($('#tbUlica14').val()) + '</ulica>');
    stringBuilder.appendLine('\t\t<cislo>' + htmlEncode($('#tbCisloDomu15').val()) + '</cislo>');
    stringBuilder.appendLine('\t\t<psc>' + htmlEncode($('#tbPSC16').val()) + '</psc>');
    stringBuilder.appendLine('\t\t<obec>' + htmlEncode($('#tbObec17').val()) + '</obec>');
    stringBuilder.appendLine('\t</adresaObvPobytu>');

    // II. Oddiel
    stringBuilder.appendLine('\t<zastupca>');
    stringBuilder.appendLine('\t<priezvisko>' + htmlEncode($('#tbPriezvisko18').val()) + '</priezvisko>');
    stringBuilder.appendLine('\t<meno>' + htmlEncode($('#tbMeno19').val()) + '</meno>');
    stringBuilder.appendLine('\t<titul>' + htmlEncode($('#tbTitulPred20').val()) + '</titul>');
    stringBuilder.appendLine('\t<titulZa>' + htmlEncode($('#tbTitulZa20').val()) + '</titulZa>');
    stringBuilder.appendLine('\t<rodneCislo>' + htmlEncode($('#t21_1RC').val()) + htmlEncode($('#t21_2RC').val()) + '</rodneCislo>');
    stringBuilder.appendLine('\t<ulica>' + htmlEncode($('#tbUlica22').val()) + '</ulica>');
    stringBuilder.appendLine('\t<cislo>' + htmlEncode($('#tbCislo23').val()) + '</cislo>');
    stringBuilder.appendLine('\t<psc>' + htmlEncode($('#tbPSC24').val()) + '</psc>');
    stringBuilder.appendLine('\t<obec>' + htmlEncode($('#tbObec25').val()) + '</obec>');
    stringBuilder.appendLine('\t<stat>' + htmlEncode($('#tbStat26').val()) + '</stat>');
    stringBuilder.appendLine('\t<tel>' + htmlEncode($('#tbTelCislo27').val()) + '</tel>');
    stringBuilder.appendLine('\t<email>' + htmlEncode($('#tbEmail28').val()) + '</email>');
    stringBuilder.appendLine('\t</zastupca>');

    stringBuilder.appendLine('</hlavicka>');

    // III. Oddiel
    stringBuilder.appendLine('<telo>');
    stringBuilder.appendLine('\t<r29>' + (document.getElementById("cbr29").checked ? '1' : '0') + '</r29>');
    stringBuilder.appendLine('\t<r30>' + htmlEncode($('#t30').val()) + '</r30>');
    stringBuilder.appendLine('\t<r31>');
    stringBuilder.appendLine('\t<priezviskoMeno>' + htmlEncode($('#r31_1').val()) + '</priezviskoMeno>');
    stringBuilder.appendLine('\t<rodneCislo>' + htmlEncode($('#r31_2a').val()) + htmlEncode($('#r31_2b').val()) + '</rodneCislo>');
    stringBuilder.appendLine('\t</r31>');
    stringBuilder.appendLine('\t<r32>');
    stringBuilder.appendLine('\t<uplatnujemNCZDNaManzela>' + (document.getElementById("r32_1").checked ? '1' : '0') + '</uplatnujemNCZDNaManzela>');
    stringBuilder.appendLine('\t<vlastnePrijmy>' + htmlEncode($('#r32_2').val()) + '</vlastnePrijmy>');
    stringBuilder.appendLine('\t<pocetMesiacov>' + htmlEncode($('#r32_3').val()) + '</pocetMesiacov>');
    stringBuilder.appendLine('\t</r32>');

    stringBuilder.appendLine('\t<r33>');
    var repeatingCount = $('[id^=layoutRow43486]').length;

    var i = 1;
    for (; i <= repeatingCount; i++) {
        stringBuilder.appendLine('\t\t<dieta>');
        stringBuilder.appendLine('\t\t\t<priezviskoMeno>' + htmlEncode(getPageValue1Xml(i, 'r33Priezvisko_1')) + '</priezviskoMeno>');
        stringBuilder.appendLine('\t\t\t<rodneCislo>' + htmlEncode(getPageValue1Xml(i, 'r33RodCislo_2a')) + htmlEncode(getPageValue1Xml(i, 'r33RodCislo_2b')) + '</rodneCislo>');
        stringBuilder.appendLine('\t\t\t<m00>' + getPageValueCh1Xml(i, 'cbM00_1') + '</m00>');
        stringBuilder.appendLine('\t\t\t<m01>' + getPageValueCh1Xml(i, 'cbM01_1') + '</m01>');
        stringBuilder.appendLine('\t\t\t<m02>' + getPageValueCh1Xml(i, 'cbM02_1') + '</m02>');
        stringBuilder.appendLine('\t\t\t<m03>' + getPageValueCh1Xml(i, 'cbM03_1') + '</m03>');
        stringBuilder.appendLine('\t\t\t<m04>' + getPageValueCh1Xml(i, 'cbM04_1') + '</m04>');
        stringBuilder.appendLine('\t\t\t<m05>' + getPageValueCh1Xml(i, 'cbM05_1') + '</m05>');
        stringBuilder.appendLine('\t\t\t<m06>' + getPageValueCh1Xml(i, 'cbM06_1') + '</m06>');
        stringBuilder.appendLine('\t\t\t<m07>' + getPageValueCh1Xml(i, 'cbM07_1') + '</m07>');
        stringBuilder.appendLine('\t\t\t<m08>' + getPageValueCh1Xml(i, 'cbM08_1') + '</m08>');
        stringBuilder.appendLine('\t\t\t<m09>' + getPageValueCh1Xml(i, 'cbM09_1') + '</m09>');
        stringBuilder.appendLine('\t\t\t<m10>' + getPageValueCh1Xml(i, 'cbM10_1') + '</m10>');
        stringBuilder.appendLine('\t\t\t<m11>' + getPageValueCh1Xml(i, 'cbM11_1') + '</m11>');
        stringBuilder.appendLine('\t\t\t<m12>' + getPageValueCh1Xml(i, 'cbM12_1') + '</m12>');
        stringBuilder.appendLine('\t\t</dieta>');
    }

    stringBuilder.appendLine('\t</r33>');


    stringBuilder.appendLine('\t<r33a>' + (document.getElementById("r33a").checked ? '1' : '0') + '</r33a>');
    stringBuilder.appendLine('\t<uplatnujemPar33Ods8>' + (document.getElementById("cb34_Uplatnujem").checked ? '1' : '0') + '</uplatnujemPar33Ods8>');

    stringBuilder.appendLine('\t<r34>');
    stringBuilder.appendLine('\t\t<priezviskoMeno>' + htmlEncode($('#r34Priezvisko_1').val()) + '</priezviskoMeno>');
    stringBuilder.appendLine('\t\t<rodneCislo>' + htmlEncode($('#r34RodCislo_2a').val()) + htmlEncode($('#r34RodCislo_2b').val()) + '</rodneCislo>');
    stringBuilder.appendLine('\t\t<m00>' + (document.getElementById("cbM00_1_OO").checked ? '1' : '0') + '</m00>');
    stringBuilder.appendLine('\t\t<m01>' + (document.getElementById("cbM01_1_OO").checked ? '1' : '0') + '</m01>');
    stringBuilder.appendLine('\t\t<m02>' + (document.getElementById("cbM02_1_OO").checked ? '1' : '0') + '</m02>');
    stringBuilder.appendLine('\t\t<m03>' + (document.getElementById("cbM03_1_OO").checked ? '1' : '0') + '</m03>');
    stringBuilder.appendLine('\t\t<m04>' + (document.getElementById("cbM04_1_OO").checked ? '1' : '0') + '</m04>');
    stringBuilder.appendLine('\t\t<m05>' + (document.getElementById("cbM05_1_OO").checked ? '1' : '0') + '</m05>');
    stringBuilder.appendLine('\t\t<m06>' + (document.getElementById("cbM06_1_OO").checked ? '1' : '0') + '</m06>');
    stringBuilder.appendLine('\t\t<m07>' + (document.getElementById("cbM07_1_OO").checked ? '1' : '0') + '</m07>');
    stringBuilder.appendLine('\t\t<m08>' + (document.getElementById("cbM08_1_OO").checked ? '1' : '0') + '</m08>');
    stringBuilder.appendLine('\t\t<m09>' + (document.getElementById("cbM09_1_OO").checked ? '1' : '0') + '</m09>');
    stringBuilder.appendLine('\t\t<m10>' + (document.getElementById("cbM10_1_OO").checked ? '1' : '0') + '</m10>');
    stringBuilder.appendLine('\t\t<m11>' + (document.getElementById("cbM11_1_OO").checked ? '1' : '0') + '</m11>');
    stringBuilder.appendLine('\t\t<m12>' + (document.getElementById("cbM12_1_OO").checked ? '1' : '0') + '</m12>');
    stringBuilder.appendLine('\t\t<druhaOsobaPodalaDPvSR>' + (document.getElementById("cb34_Oznamujem").checked ? '1' : '0') + '</druhaOsobaPodalaDPvSR>');
    stringBuilder.appendLine('\t\t<dokladRocZuct>' + (document.getElementById("cbVykonane_RZP").checked ? '1' : '0') + '</dokladRocZuct>');
    stringBuilder.appendLine('\t\t<dokladVyskaDane>' + (document.getElementById("cbPreukazujuce_ZDP").checked ? '1' : '0') + '</dokladVyskaDane>');
    stringBuilder.appendLine('\t</r34>');
    stringBuilder.appendLine('\t<r34a>' + htmlEncode($('#r34aZakladDane').val()) + '</r34a>');


    // IV. Oddiel
    stringBuilder.appendLine('\t<r35>');
    stringBuilder.appendLine('\t<uplatDanBonusZaplatUroky>' + (document.getElementById("r35_1").checked ? '1' : '0') + '</uplatDanBonusZaplatUroky>');
    stringBuilder.appendLine('\t<zaplateneUroky>' + htmlEncode($('#r35_2').val()) + '</zaplateneUroky>');
    stringBuilder.appendLine('\t<pocetMesiacov>' + htmlEncode($('#r35_3').val()) + '</pocetMesiacov>');
    stringBuilder.appendLine('\t<datumZacatiaUroceniaUveru>' + htmlEncode($('#r35Datum').val()) + '</datumZacatiaUroceniaUveru>');
    stringBuilder.appendLine('\t<datumUzavretiaZmluvyOUvere>' + htmlEncode($('#datumZmluvaUver').val()) + '</datumUzavretiaZmluvyOUvere>');
    stringBuilder.appendLine('\t</r35>');

    // V. Oddiel
    stringBuilder.appendLine('\t<r36>' + htmlEncode($('#r36').val()) + '</r36>');
    stringBuilder.appendLine('\t<r36a>' + htmlEncode($('#r36a').val()) + '</r36a>');
    stringBuilder.appendLine('\t<r37>' + htmlEncode($('#r37').val()) + '</r37>');
    stringBuilder.appendLine('\t<r38>' + htmlEncode($('#r38').val()) + '</r38>');

    // VI. Oddiel
    stringBuilder.appendLine('\t<tabulka1>');
    stringBuilder.appendLine('\t\t<t1r1>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R1S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R1S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r1>');
    stringBuilder.appendLine('\t\t<t1r2>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R2S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R2S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r2>');
    stringBuilder.appendLine('\t\t<t1r3>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R3S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R3S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r3>');
    stringBuilder.appendLine('\t\t<t1r4>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R4S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R4S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r4>');
    stringBuilder.appendLine('\t\t<t1r5>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R5S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R5S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r5>');
    stringBuilder.appendLine('\t\t<t1r6>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R6S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R6S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r6>');
    stringBuilder.appendLine('\t\t<t1r7>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R7S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R7S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r7>');
    stringBuilder.appendLine('\t\t<t1r8>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R8S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R8S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r8>');
    stringBuilder.appendLine('\t\t<t1r9>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R9S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R9S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r9>');
    stringBuilder.appendLine('\t\t<t1r10>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R10S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R10S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r10>');
    stringBuilder.appendLine('\t\t<t1r11>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R11S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R11S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r11>');
    stringBuilder.appendLine('\t\t<t1r12>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R12S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R12S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r12>');
    stringBuilder.appendLine('\t\t<t1r13>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1R13S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1R13S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r13>');
    stringBuilder.appendLine('\t</tabulka1>');
    stringBuilder.appendLine('\t<mikrodanovnikPar2w>' + (document.getElementById("cbMicroDanovnik").checked ? '1' : '0') + '</mikrodanovnikPar2w>');
    stringBuilder.appendLine('\t<vydavkyPar6ods11_ods1a2>' + (document.getElementById("cbPriPrijmoch11Ods6Zak1a2").checked ? '1' : '0') + '</vydavkyPar6ods11_ods1a2>');
    stringBuilder.appendLine('\t<vydavkyPar6ods11_ods3>' + (document.getElementById("cbPriPrijmoch11Ods6Zak3").checked ? '1' : '0') + '</vydavkyPar6ods11_ods3>');
    stringBuilder.appendLine('\t<vydavkyPar6ods11_ods4>' + (document.getElementById("cbPriPrijmoch11Ods6Zak4").checked ? '1' : '0') + '</vydavkyPar6ods11_ods4>');
    stringBuilder.appendLine('\t<vydavkyPar6ods10_ods1a2>' + (document.getElementById("cbPriPrijmoch10Ods6Zak1a2").checked ? '1' : '0') + '</vydavkyPar6ods10_ods1a2>');
    stringBuilder.appendLine('\t<vydavkyPar6ods10_ods4>' + (document.getElementById("cbPriPrijmoch10Ods6Zak4").checked ? '1' : '0') + '</vydavkyPar6ods10_ods4>');
    stringBuilder.appendLine('\t<vydavkyPoistPar6ods11_ods1a2>' + htmlEncode($('#tbPrekazatenePoistne').val()) + '</vydavkyPoistPar6ods11_ods1a2>');
    stringBuilder.appendLine('\t<uplatnujemPar17ods17_ods1a2>' + (document.getElementById("cbPriPrijmoch17Ods6Zak1a2").checked ? '1' : '0') + '</uplatnujemPar17ods17_ods1a2>');
    stringBuilder.appendLine('\t<uplatnujemPar17ods17_ods3a4>' + (document.getElementById("cbPriPrijmoch17Ods6Zak3a4").checked ? '1' : '0') + '</uplatnujemPar17ods17_ods3a4>');
    stringBuilder.appendLine('\t<ukoncujemUplatnovaniePar17ods17_ods1a2>' + (document.getElementById("cbUkoncPriPrijmoch17Ods6Zak1a2").checked ? '1' : '0') + '</ukoncujemUplatnovaniePar17ods17_ods1a2>');
    stringBuilder.appendLine('\t<ukoncujemUplatnovaniePar17ods17_ods3a4>' + (document.getElementById("cbUkoncPriPrijmoch17Ods6Zak3a4").checked ? '1' : '0') + '</ukoncujemUplatnovaniePar17ods17_ods3a4>');
    stringBuilder.appendLine('\t<zdanitelnePrijmyPar6ods1>' + htmlEncode($('#tbZdanPrijmy').val()) + '</zdanitelnePrijmyPar6ods1>');
    stringBuilder.appendLine('\t<tabulka1a>');
    stringBuilder.appendLine('\t\t<t1r1>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1aR1S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1aR1S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r1>');
    stringBuilder.appendLine('\t\t<t1r2>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1aR2S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1aR2S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r2>');
    stringBuilder.appendLine('\t\t<t1r3>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1aR3S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1aR3S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r3>');
    stringBuilder.appendLine('\t\t<t1r4>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1aR4S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1aR4S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r4>');
    stringBuilder.appendLine('\t\t<t1r5>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1aR5S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1aR5S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r5>');
    stringBuilder.appendLine('\t\t<t1r6>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1aR6S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1aR6S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r6>');
    stringBuilder.appendLine('\t</tabulka1a>');

    stringBuilder.appendLine('\t<tabulka1b>');
    stringBuilder.appendLine('\t\t<t1r1>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1bR1S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1bR1S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r1>');
    stringBuilder.appendLine('\t\t<t1r2>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t1bR2S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t1bR2S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t1r2>');
    stringBuilder.appendLine('\t</tabulka1b>');

    stringBuilder.appendLine('\t<r39>' + htmlEncode($('#t39').val()) + '</r39>');
    stringBuilder.appendLine('\t<r40>' + htmlEncode($('#t40').val()) + '</r40>');
    stringBuilder.appendLine('\t<r41>' + htmlEncode($('#t41').val()) + '</r41>');
    stringBuilder.appendLine('\t<r42>' + htmlEncode($('#t42').val()) + '</r42>');
    stringBuilder.appendLine('\t<r43>' + htmlEncode($('#t43').val()) + '</r43>');
    stringBuilder.appendLine('\t<r44>' + htmlEncode($('#t44').val()) + '</r44>');
    stringBuilder.appendLine('\t<r45>' + htmlEncode($('#t45').val()) + '</r45>');
    stringBuilder.appendLine('\t<r46>' + htmlEncode($('#t46').val()) + '</r46>');

    stringBuilder.appendLine('\t<r47>');
    stringBuilder.appendLine('\t\t<rok>2021</rok>');
    stringBuilder.appendLine('\t\t<udaje>');
    stringBuilder.appendLine('\t\t\t<r02>' + htmlEncode($('#R2_47').val()) + '</r02>');
    stringBuilder.appendLine('\t\t\t<r03>' + htmlEncode($('#R3_47').val()) + '</r03>');
    stringBuilder.appendLine('\t\t\t<r04>' + htmlEncode($('#R4_47').val()) + '</r04>');
    stringBuilder.appendLine('\t\t</udaje>');
    stringBuilder.appendLine('\t</r47>');

    stringBuilder.appendLine('\t<r48>');
    stringBuilder.appendLine('\t\t<rok>2022</rok>');
    stringBuilder.appendLine('\t\t<udaje>');
    stringBuilder.appendLine('\t\t\t<r02>' + htmlEncode($('#R2_48').val()) + '</r02>');
    stringBuilder.appendLine('\t\t\t<r03>' + htmlEncode($('#R3_48').val()) + '</r03>');
    stringBuilder.appendLine('\t\t\t<r04>' + htmlEncode($('#R4_48').val()) + '</r04>');
    stringBuilder.appendLine('\t\t</udaje>');
    stringBuilder.appendLine('\t</r48>');

    stringBuilder.appendLine('\t<r49>');
    stringBuilder.appendLine('\t\t<rok>2023</rok>');
    stringBuilder.appendLine('\t\t<udaje>');
    stringBuilder.appendLine('\t\t\t<r02>' + htmlEncode($('#R2_49').val()) + '</r02>');
    stringBuilder.appendLine('\t\t\t<r03>' + htmlEncode($('#R3_49').val()) + '</r03>');
    stringBuilder.appendLine('\t\t\t<r04>' + htmlEncode($('#R4_49').val()) + '</r04>');
    stringBuilder.appendLine('\t\t</udaje>');
    stringBuilder.appendLine('\t</r49>');

    stringBuilder.appendLine('\t<r50>');
    stringBuilder.appendLine('\t\t<rok>2024</rok>');
    stringBuilder.appendLine('\t\t<udaje>');
    stringBuilder.appendLine('\t\t\t<r02>' + htmlEncode($('#R2_50').val()) + '</r02>');
    stringBuilder.appendLine('\t\t\t<r03>' + htmlEncode($('#R3_50').val()) + '</r03>');
    stringBuilder.appendLine('\t\t\t<r04>' + htmlEncode($('#R4_50').val()) + '</r04>');
    stringBuilder.appendLine('\t\t</udaje>');
    stringBuilder.appendLine('\t</r50>');

    stringBuilder.appendLine('\t<r50a>');
    stringBuilder.appendLine('\t\t<rok>2025</rok>');
    stringBuilder.appendLine('\t\t<udaje>');
    stringBuilder.appendLine('\t\t\t<r02>' + htmlEncode($('#R2_50a').val()) + '</r02>');
    stringBuilder.appendLine('\t\t\t<r04>' + htmlEncode($('#R4_50a').val()) + '</r04>');
    stringBuilder.appendLine('\t\t</udaje>');
    stringBuilder.appendLine('\t</r50a>');

    stringBuilder.appendLine('\t<r51>' + htmlEncode($('#t51').val()) + '</r51>');
    stringBuilder.appendLine('\t<r52>' + htmlEncode($('#t52').val()) + '</r52>');
    stringBuilder.appendLine('\t<r53>' + htmlEncode($('#t53').val()) + '</r53>');
    stringBuilder.appendLine('\t<r54>' + htmlEncode($('#t54').val()) + '</r54>');
    stringBuilder.appendLine('\t<r54a>' + htmlEncode($('#t54a').val()) + '</r54a>');
    stringBuilder.appendLine('\t<r55>' + htmlEncode($('#t55').val()) + '</r55>');
    stringBuilder.appendLine('\t<r56>' + htmlEncode($('#t56').val()) + '</r56>');
    stringBuilder.appendLine('\t<r57>' + htmlEncode($('#t57').val()) + '</r57>');
    stringBuilder.appendLine('\t<r58>' + htmlEncode($('#t58').val()) + '</r58>');
    stringBuilder.appendLine('\t<r59>' + htmlEncode($('#t59').val()) + '</r59>');
    stringBuilder.appendLine('\t<r60>' + htmlEncode($('#t60').val()) + '</r60>');
    stringBuilder.appendLine('\t<r61>' + htmlEncode($('#t61').val()) + '</r61>');
    stringBuilder.appendLine('\t<r62>' + htmlEncode($('#t62').val()) + '</r62>');
    stringBuilder.appendLine('\t<r63>' + htmlEncode($('#t63').val()) + '</r63>');
    stringBuilder.appendLine('\t<r64>' + htmlEncode($('#t64').val()) + '</r64>');
    stringBuilder.appendLine('\t<r65>' + htmlEncode($('#t65').val()) + '</r65>');

    stringBuilder.appendLine('\t<tabulka2>');
    stringBuilder.appendLine('\t\t<t2r1>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R1S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R1S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r1>');
    stringBuilder.appendLine('\t\t<t2r2>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R2S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R2S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r2>');
    stringBuilder.appendLine('\t\t<t2r3>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R3S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R3S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r3>');
    stringBuilder.appendLine('\t\t<t2r4>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R4S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R4S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r4>');
    stringBuilder.appendLine('\t\t<t2r5>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R5S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R5S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r5>');
    stringBuilder.appendLine('\t\t<t2r6>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R6S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R6S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r6>');
    stringBuilder.appendLine('\t\t<t2r7>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R7S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R7S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r7>');
    stringBuilder.appendLine('\t\t<t2r8>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R8S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R8S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r8>');
    stringBuilder.appendLine('\t\t<t2r9>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R9S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R9S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r9>');
    stringBuilder.appendLine('\t\t<t2r10>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R10S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R10S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r10>');
    stringBuilder.appendLine('\t\t<t2r11>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R11S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R11S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r11>');
    stringBuilder.appendLine('\t\t<t2r12>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R12S1').val()) + '</s1>');
    //stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t2R12S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t2r12>');
    //	stringBuilder.appendLine('\t\t<t2r13>');
    //	stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t2R13S1').val()) + '</s1>');
    //stringBuilder.appendLine('\t\t</t2r13>');
    stringBuilder.appendLine('\t</tabulka2>');

    stringBuilder.appendLine('\t<r66>' + htmlEncode($('#t66').val()) + '</r66>');
    stringBuilder.appendLine('\t<r67>' + htmlEncode($('#t67').val()) + '</r67>');
    stringBuilder.appendLine('\t<r68>' + htmlEncode($('#t68').val()) + '</r68>');

    // VIII. Oddiel
    stringBuilder.appendLine('\t<tabulka3>');
    stringBuilder.appendLine('\t\t<t3r1>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R1S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R1S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r1>');
    stringBuilder.appendLine('\t\t<t3r2>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R2S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R2S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r2>');
    stringBuilder.appendLine('\t\t<t3r3>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R3S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R3S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r3>');
    stringBuilder.appendLine('\t\t<t3r4>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R4S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R4S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r4>');
    stringBuilder.appendLine('\t\t<t3r5>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R5S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R5S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r5>');
    stringBuilder.appendLine('\t\t<t3r6>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R6S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R6S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r6>');
    stringBuilder.appendLine('\t\t<t3r7>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R7S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R7S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r7>');
    stringBuilder.appendLine('\t\t<t3r8>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R8S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R8S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r8>');
    stringBuilder.appendLine('\t\t<t3r9>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R9S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R9S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r9>');
    stringBuilder.appendLine('\t\t<t3r10>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R10S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R10S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r10>');
    stringBuilder.appendLine('\t\t<t3r11>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R11S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R11S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r11>');
    stringBuilder.appendLine('\t\t<t3r12>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R12S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R12S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r12>');
    stringBuilder.appendLine('\t\t<t3r13>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R13S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R13S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r13>');
    stringBuilder.appendLine('\t\t<t3r14>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R14S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R14S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r14>');
    stringBuilder.appendLine('\t\t<t3r15>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R15S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R15S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r15>');
    stringBuilder.appendLine('\t\t<t3r16>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R16S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R16S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r16>');
    stringBuilder.appendLine('\t\t<t3r17>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R17S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R17S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r17>');
    stringBuilder.appendLine('\t\t<t3r18>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R18S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t</t3r18>');
    stringBuilder.appendLine('\t\t<t3r19>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#t3R19S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#t3R19S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</t3r19>');
    stringBuilder.appendLine('\t</tabulka3>');

    stringBuilder.appendLine('\t<r69>' + htmlEncode($('#t69').val()) + '</r69>');
    stringBuilder.appendLine('\t<r70>' + htmlEncode($('#t70').val()) + '</r70>');
    stringBuilder.appendLine('\t<r71>' + htmlEncode($('#t71').val()) + '</r71>');
    stringBuilder.appendLine('\t<r72>' + htmlEncode($('#t72').val()) + '</r72>');
    stringBuilder.appendLine('\t<r73>' + htmlEncode($('#t73').val()) + '</r73>');
    stringBuilder.appendLine('\t<r74>' + htmlEncode($('#t74').val()) + '</r74>');
    stringBuilder.appendLine('\t<r75>' + htmlEncode($('#t75').val()) + '</r75>');

    stringBuilder.appendLine('\t<r77>' + htmlEncode($('#t77').val()) + '</r77>');
    stringBuilder.appendLine('\t<r78>' + htmlEncode($('#t78').val()) + '</r78>');
    stringBuilder.appendLine('\t<r79>' + htmlEncode($('#t79').val()) + '</r79>');
    stringBuilder.appendLine('\t<r80>' + htmlEncode($('#t80').val()) + '</r80>');
    stringBuilder.appendLine('\t<r81>' + htmlEncode($('#t81').val()) + '</r81>');
    stringBuilder.appendLine('\t<r82>' + htmlEncode($('#t82').val()) + '</r82>');
    stringBuilder.appendLine('\t<r83>' + htmlEncode($('#t83').val()) + '</r83>');
    stringBuilder.appendLine('\t<r84>' + htmlEncode($('#t84').val()) + '</r84>');
    stringBuilder.appendLine('\t<r85>' + htmlEncode($('#t85').val()) + '</r85>');
    stringBuilder.appendLine('\t<r86>' + htmlEncode($('#t86').val()) + '</r86>');
    stringBuilder.appendLine('\t<r87>' + htmlEncode($('#t87').val()) + '</r87>');
    stringBuilder.appendLine('\t<r88>' + htmlEncode($('#t88').val()) + '</r88>');
    stringBuilder.appendLine('\t<r89>' + htmlEncode($('#t89').val()) + '</r89>');
    stringBuilder.appendLine('\t<r90>' + htmlEncode($('#t90').val()) + '</r90>');
    stringBuilder.appendLine('\t<r91>' + htmlEncode($('#t91').val()) + '</r91>');
    stringBuilder.appendLine('\t<r92>' + htmlEncode($('#t92').val()) + '</r92>');
    stringBuilder.appendLine('\t<r93>' + htmlEncode($('#t93').val()) + '</r93>');
    stringBuilder.appendLine('\t<r94>' + htmlEncode($('#t94').val()) + '</r94>');
    stringBuilder.appendLine('\t<r95>' + htmlEncode($('#t95').val()) + '</r95>');
    stringBuilder.appendLine('\t<r96>' + htmlEncode($('#t96').val()) + '</r96>');
    stringBuilder.appendLine('\t<r97>' + htmlEncode($('#t97').val()) + '</r97>');
    stringBuilder.appendLine('\t<r98>' + htmlEncode($('#t98').val()) + '</r98>');
    stringBuilder.appendLine('\t<r99>' + htmlEncode($('#t99').val()) + '</r99>');
    stringBuilder.appendLine('\t<r100>' + htmlEncode($('#t100').val()) + '</r100>');
    stringBuilder.appendLine('\t<r101>' + htmlEncode($('#t101').val()) + '</r101>');
    stringBuilder.appendLine('\t<r102>' + htmlEncode($('#t102').val()) + '</r102>');
    stringBuilder.appendLine('\t<r103>' + htmlEncode($('#t103').val()) + '</r103>');
    stringBuilder.appendLine('\t<r104>' + htmlEncode($('#t104').val()) + '</r104>');
    stringBuilder.appendLine('\t<r105>' + htmlEncode($('#t105').val()) + '</r105>');
    stringBuilder.appendLine('\t<r106>' + htmlEncode($('#t106').val()) + '</r106>');
    stringBuilder.appendLine('\t<r107>' + htmlEncode($('#t107').val()) + '</r107>');
    stringBuilder.appendLine('\t<r108>' + htmlEncode($('#t108').val()) + '</r108>');
    stringBuilder.appendLine('\t<r109>' + htmlEncode($('#t109').val()) + '</r109>');
    stringBuilder.appendLine('\t<r110>' + htmlEncode($('#t110').val()) + '</r110>');
    stringBuilder.appendLine('\t<r111>' + htmlEncode($('#t111').val()) + '</r111>');
    stringBuilder.appendLine('\t<r112>' + htmlEncode($('#t112').val()) + '</r112>');
    stringBuilder.appendLine('\t<r113>' + htmlEncode($('#t113').val()) + '</r113>');
    stringBuilder.appendLine('\t<r114>' + htmlEncode($('#t114').val()) + '</r114>');
    stringBuilder.appendLine('\t<r115>' + htmlEncode($('#t115').val()) + '</r115>');
    stringBuilder.appendLine('\t<r116>' + htmlEncode($('#t116').val()) + '</r116>');
    stringBuilder.appendLine('\t<r116a>' + htmlEncode($('#t116a').val()) + '</r116a>');
    stringBuilder.appendLine('\t<r117>' + htmlEncode($('#t117').val()) + '</r117>');
    stringBuilder.appendLine('\t<r118>' + htmlEncode($('#t118').val()) + '</r118>');
    stringBuilder.appendLine('\t<r119>' + htmlEncode($('#t119').val()) + '</r119>');
    stringBuilder.appendLine('\t<r120>' + htmlEncode($('#t120').val()) + '</r120>');
    stringBuilder.appendLine('\t<r121>' + htmlEncode($('#t121').val()) + '</r121>');
    stringBuilder.appendLine('\t<r122>' + htmlEncode($('#t122').val()) + '</r122>');
    stringBuilder.appendLine('\t<r123>' + htmlEncode($('#t123').val()) + '</r123>');
    stringBuilder.appendLine('\t<r124>' + htmlEncode($('#t124').val()) + '</r124>');
    stringBuilder.appendLine('\t<r125>' + htmlEncode($('#t125').val()) + '</r125>');
    stringBuilder.appendLine('\t<r126>' + htmlEncode($('#t126').val()) + '</r126>');
    stringBuilder.appendLine('\t<r127>' + htmlEncode($('#t127').val()) + '</r127>');
    stringBuilder.appendLine('\t<r128>' + htmlEncode($('#t128').val()) + '</r128>');
    stringBuilder.appendLine('\t<r129>' + htmlEncode($('#t129').val()) + '</r129>');
    stringBuilder.appendLine('\t<r130>' + htmlEncode($('#t130').val()) + '</r130>');
    stringBuilder.appendLine('\t<r131>' + htmlEncode($('#t131').val()) + '</r131>');
    stringBuilder.appendLine('\t<r132>' + htmlEncode($('#t132').val()) + '</r132>');
    stringBuilder.appendLine('\t<r133>' + htmlEncode($('#t133').val()) + '</r133>');
    stringBuilder.appendLine('\t<r134>' + htmlEncode($('#t134').val()) + '</r134>');
    stringBuilder.appendLine('\t<r135>' + htmlEncode($('#t135').val()) + '</r135>');
    stringBuilder.appendLine('\t<r136>' + htmlEncode($('#t136').val()) + '</r136>');
    stringBuilder.appendLine('\t<r137>' + htmlEncode($('#t137').val()) + '</r137>');
    stringBuilder.appendLine('\t<r138>' + htmlEncode($('#t138').val()) + '</r138>');
    stringBuilder.appendLine('\t<r139>' + htmlEncode($('#t139').val()) + '</r139>');
    stringBuilder.appendLine('\t<r140>' + htmlEncode($('#t140').val()) + '</r140>');
    stringBuilder.appendLine('\t<r141>' + htmlEncode($('#t141').val()) + '</r141>');
    stringBuilder.appendLine('\t<r142>' + htmlEncode($('#t142').val()) + '</r142>');
    stringBuilder.appendLine('\t<r143>' + htmlEncode($('#t143').val()) + '</r143>');
    stringBuilder.appendLine('\t<r144>' + htmlEncode($('#t144').val()) + '</r144>');
    stringBuilder.appendLine('\t<r145>' + htmlEncode($('#t145').val()) + '</r145>');
    stringBuilder.appendLine('\t<r146>' + htmlEncode($('#t146').val()) + '</r146>');
    stringBuilder.appendLine('\t<r146a>' + htmlEncode($('#t146a').val()) + '</r146a>');
    stringBuilder.appendLine('\t<r147>' + htmlEncode($('#t147').val()) + '</r147>');
    stringBuilder.appendLine('\t<r148>' + htmlEncode($('#t148').val()) + '</r148>');
    stringBuilder.appendLine('\t<r149>' + (document.getElementById("t149").checked ? '1' : '0') + '</r149>');
    stringBuilder.appendLine('\t<r150>' + htmlEncode($('#t150').val()) + '</r150>');
    stringBuilder.appendLine('\t<r151>');
    stringBuilder.appendLine('\t\t<ico>' + htmlEncode($('#tbico152').val()) + '</ico>');
    stringBuilder.appendLine('\t\t<splnam3per>' + (document.getElementById("cbSplnam3Per").checked ? '1' : '0') + '</splnam3per>');
    stringBuilder.appendLine('\t\t<neuplatnujemPar50>' + (document.getElementById("cbNeuplatnujem").checked ? '1' : '0') + '</neuplatnujemPar50>');
    stringBuilder.appendLine('\t\t<obchodneMeno>');
    stringBuilder.appendLine('\t\t\t<riadok><![CDATA[' + $('#tbObchMeno152').val().substr(0, 37) + ']]></riadok>');
    stringBuilder.appendLine('\t\t\t<riadok><![CDATA[' + $('#tbObchMeno152').val().substr(37, 37) + ']]></riadok>');
    stringBuilder.appendLine('\t\t</obchodneMeno>');
    stringBuilder.appendLine('\t\t<suhlasSoZaslanim>' + (document.getElementById("chbsuhlas").checked ? '1' : '0') + '</suhlasSoZaslanim>');
    stringBuilder.appendLine('\t</r151>');
    stringBuilder.appendLine('\t<r152>' + htmlEncode($('#tbPodiel152').val()) + '</r152>');
    stringBuilder.appendLine('\t<r153>');
    stringBuilder.appendLine('\t\t<neuplatnujemPar50aa>' + (document.getElementById("cbParagraf50aa").checked ? '1' : '0') + '</neuplatnujemPar50aa>');
    stringBuilder.appendLine('\t\t<rodicA>');
    stringBuilder.appendLine('\t\t\t<rodneCislo>' + htmlEncode($('#tbRodneCislo153A_1').val()) + htmlEncode($('#tbRodneCislo153A_2').val()) + '</rodneCislo>');
    stringBuilder.appendLine('\t\t\t<priezvisko>' + htmlEncode($('#Priezvisko153A').val()) + '</priezvisko>');
    stringBuilder.appendLine('\t\t\t<meno>' + htmlEncode($('#Meno153A').val()) + '</meno>');
    stringBuilder.appendLine('\t\t</rodicA>');
    stringBuilder.appendLine('\t\t<rodicB>');
    stringBuilder.appendLine('\t\t\t<rodneCislo>' + htmlEncode($('#tbRodneCislo153B_1').val()) + htmlEncode($('#tbRodneCislo153B_2').val()) + '</rodneCislo>');
    stringBuilder.appendLine('\t\t\t<priezvisko>' + htmlEncode($('#Priezvisko153B').val()) + '</priezvisko>');
    stringBuilder.appendLine('\t\t\t<meno>' + htmlEncode($('#Meno153B').val()) + '</meno>');
    stringBuilder.appendLine('\t\t</rodicB>');
    stringBuilder.appendLine('\t\t<bolZverenyDoStarostlivosti>' + (document.getElementById("chNahrStar").checked ? '1' : '0') + '</bolZverenyDoStarostlivosti>');
    stringBuilder.appendLine('\t</r153>');


    // XIV. Oddiel
    stringBuilder.appendLine('\t<osobitneZaznamy>');
    stringBuilder.appendLine('\t\t<uvadza>' + (document.getElementById("cbUvadza").checked ? '1' : '0') + '</uvadza>');


    for (var i = 0; i < 20; i++) {
        if (i == 0) {
            stringBuilder.appendLine('\t\t<udajeOprijmoch>');
            stringBuilder.appendLine('\t\t\t<kodStatu>' + htmlEncode($('#odd13kod').val()) + '</kodStatu>');
            stringBuilder.appendLine('\t\t\t<druhPrimuPar>' + htmlEncode($('#odd13Par').val()) + '</druhPrimuPar>');
            stringBuilder.appendLine('\t\t\t<druhPrimuOds>' + htmlEncode($('#odd13Ods').val()) + '</druhPrimuOds>');
            stringBuilder.appendLine('\t\t\t<druhPrimuPis>' + htmlEncode($('#odd13Pism').val()) + '</druhPrimuPis>');
            stringBuilder.appendLine('\t\t\t<prijmy>' + htmlEncode($('#odd13Prijmy').val()) + '</prijmy>');
            stringBuilder.appendLine('\t\t\t<vydavky>' + htmlEncode($('#odd13Vydavky').val()) + '</vydavky>');
            stringBuilder.appendLine('\t\t\t<zTohoVydavky>' + htmlEncode($('#odd13zToho').val()) + '</zTohoVydavky>');
            stringBuilder.appendLine('\t\t</udajeOprijmoch>');
        } else {
            if (!document.getElementById("layoutRow43368_Repeating_" + i)) break;
            stringBuilder.appendLine('\t\t<udajeOprijmoch>');
            stringBuilder.appendLine('\t\t\t<kodStatu>' + htmlEncode($('#odd13kod_Repeating_' + i).val()) + '</kodStatu>');
            stringBuilder.appendLine('\t\t\t<druhPrimuPar>' + htmlEncode($('#odd13Par_Repeating_' + i).val()) + '</druhPrimuPar>');
            stringBuilder.appendLine('\t\t\t<druhPrimuOds>' + htmlEncode($('#odd13Ods_Repeating_' + i).val()) + '</druhPrimuOds>');
            stringBuilder.appendLine('\t\t\t<druhPrimuPis>' + htmlEncode($('#odd13Pism_Repeating_' + i).val()) + '</druhPrimuPis>');
            stringBuilder.appendLine('\t\t\t<prijmy>' + htmlEncode($('#odd13Prijmy_Repeating_' + i).val()) + '</prijmy>');
            stringBuilder.appendLine('\t\t\t<vydavky>' + htmlEncode($('#odd13Vydavky_Repeating_' + i).val()) + '</vydavky>');
            stringBuilder.appendLine('\t\t\t<zTohoVydavky>' + htmlEncode($('#odd13zToho_Repeating_' + i).val()) + '</zTohoVydavky>');
            stringBuilder.appendLine('\t\t</udajeOprijmoch>');
        }
    }
    stringBuilder.appendLine('\t\t<rekreaciaPar19ods2>' + (document.getElementById("chbRekreacia").checked ? '1' : '0') + '</rekreaciaPar19ods2>');
    stringBuilder.appendLine('\t\t<rekreaciaSuma>' + htmlEncode($('#valRekreacia').val()) + '</rekreaciaSuma>');
    stringBuilder.appendLine('\t\t<zaznamy><![CDATA[' + $('#taZaznamy').val() + ']]></zaznamy>');
    stringBuilder.appendLine('\t</osobitneZaznamy>');

    stringBuilder.appendLine('\t<r154>' + htmlEncode($('#t154').val()) + '</r154>');
    stringBuilder.appendLine('\t<datumVyhlasenia>' + htmlEncode($('#dtpDatumSpravneUplne').val()) + '</datumVyhlasenia>');

    // XV. Oddiel
    stringBuilder.appendLine('\t<danovyPreplatokBonus>');
    stringBuilder.appendLine('\t\t<vyplatitDanovyBonus>' + (document.getElementById("cbVyplatit").checked ? '1' : '0') + '</vyplatitDanovyBonus>');
    stringBuilder.appendLine('\t\t<vyplatitDanovyBonusUroky>' + (document.getElementById("chBonus").checked ? '1' : '0') + '</vyplatitDanovyBonusUroky>');
    stringBuilder.appendLine('\t\t<vratitDanPreplatok>' + (document.getElementById("cbVratenie").checked ? '1' : '0') + '</vratitDanPreplatok>');
    stringBuilder.appendLine('\t\t<sposobPlatby>');
    stringBuilder.appendLine('\t\t\t<poukazka>' + (document.getElementById("cbPoukazkaDB").checked ? '1' : '0') + '</poukazka>');
    stringBuilder.appendLine('\t\t\t<ucet>' + (document.getElementById("cbUcetDB").checked ? '1' : '0') + '</ucet>');
    stringBuilder.appendLine('\t\t\t<ucetZahranicie>' + (document.getElementById("cbUcetZah").checked ? '1' : '0') + '</ucetZahranicie>');
    stringBuilder.appendLine('\t\t</sposobPlatby>');
    stringBuilder.appendLine('\t\t<bankovyUcet>');
    stringBuilder.appendLine('\t\t\t<IBAN>' + htmlEncode($('#tbIBAN').val()) + '</IBAN>');
    stringBuilder.appendLine('\t\t</bankovyUcet>');
    stringBuilder.appendLine('\t\t<datum>' + htmlEncode($('#dtpDatumDB').val()) + '</datum>');
    stringBuilder.appendLine('\t</danovyPreplatokBonus>');

    var lr = $("[id^='layoutRow43502']");
    var polePoli = new Array();
    polePoli.push(lr.eq(0).find("[id^='DatumProjektu']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r1DatumOd']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r1DatumDo']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r1Vyska']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r1Odp']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r2DatumOd']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r2DatumDo']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r2Vyska']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r2Odp']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r3DatumOd']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r3DatumDo']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r3Vyska']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r3Odp']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r4DatumOd']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r4DatumDo']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r4Vyska']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r4Odp']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r5DatumOd']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r5DatumDo']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r5Vyska']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r5Odp']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r6']").val());
    polePoli.push(lr.eq(0).find("[id^='CieleProjektu']").val());
    polePoli.push(lr.eq(0).find("[id^='Pri1r7']").val());
    var anoNie = false;
    for (var tu = 0; tu < polePoli.length; tu++) {
        if (polePoli[tu] != "") {
            anoNie = true;
        }
    }

    if (anoNie == true || lr.length > 1) {
        lr.each(function () {
            stringBuilder.appendLine('\t<prilPar30cOdpocetVydavkov>');
            stringBuilder.appendLine('\t\t<projektCislo>' + htmlEncode($(this).find("[id^='ProjektCislo']").val()) + '</projektCislo>');
            stringBuilder.appendLine('\t\t<pocetProjektov>' + htmlEncode($(this).find("[id^='PocetProjektov']").val()) + '</pocetProjektov>');
            stringBuilder.appendLine('\t\t<datumRealizacie>' + htmlEncode($(this).find("[id^='DatumProjektu']").val()) + '</datumRealizacie>');
            stringBuilder.appendLine('\t\t<r01>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieOd>' + htmlEncode($(this).find("[id^='Pri1r1DatumOd']").val()) + '</zdanObdobieOd>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieDo>' + htmlEncode($(this).find("[id^='Pri1r1DatumDo']").val()) + '</zdanObdobieDo>');
            stringBuilder.appendLine('\t\t\t<narok>' + htmlEncode($(this).find("[id^='Pri1r1Vyska']").val()) + '</narok>');
            stringBuilder.appendLine('\t\t\t<odpocitanaCast>' + htmlEncode($(this).find("[id^='Pri1r1Odp']").val()) + '</odpocitanaCast>');
            stringBuilder.appendLine('\t\t</r01>');
            stringBuilder.appendLine('\t\t<r02>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieOd>' + htmlEncode($(this).find("[id^='Pri1r2DatumOd']").val()) + '</zdanObdobieOd>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieDo>' + htmlEncode($(this).find("[id^='Pri1r2DatumDo']").val()) + '</zdanObdobieDo>');
            stringBuilder.appendLine('\t\t\t<narok>' + htmlEncode($(this).find("[id^='Pri1r2Vyska']").val()) + '</narok>');
            stringBuilder.appendLine('\t\t\t<odpocitanaCast>' + htmlEncode($(this).find("[id^='Pri1r2Odp']").val()) + '</odpocitanaCast>');
            stringBuilder.appendLine('\t\t</r02>');
            stringBuilder.appendLine('\t\t<r03>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieOd>' + htmlEncode($(this).find("[id^='Pri1r3DatumOd']").val()) + '</zdanObdobieOd>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieDo>' + htmlEncode($(this).find("[id^='Pri1r3DatumDo']").val()) + '</zdanObdobieDo>');
            stringBuilder.appendLine('\t\t\t<narok>' + htmlEncode($(this).find("[id^='Pri1r3Vyska']").val()) + '</narok>');
            stringBuilder.appendLine('\t\t\t<odpocitanaCast>' + htmlEncode($(this).find("[id^='Pri1r3Odp']").val()) + '</odpocitanaCast>');
            stringBuilder.appendLine('\t\t</r03>');
            stringBuilder.appendLine('\t\t<r04>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieOd>' + htmlEncode($(this).find("[id^='Pri1r4DatumOd']").val()) + '</zdanObdobieOd>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieDo>' + htmlEncode($(this).find("[id^='Pri1r4DatumDo']").val()) + '</zdanObdobieDo>');
            stringBuilder.appendLine('\t\t\t<narok>' + htmlEncode($(this).find("[id^='Pri1r4Vyska']").val()) + '</narok>');
            stringBuilder.appendLine('\t\t\t<odpocitanaCast>' + htmlEncode($(this).find("[id^='Pri1r4Odp']").val()) + '</odpocitanaCast>');
            stringBuilder.appendLine('\t\t</r04>');
            stringBuilder.appendLine('\t\t<r05>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieOd>' + htmlEncode($(this).find("[id^='Pri1r5DatumOd']").val()) + '</zdanObdobieOd>');
            stringBuilder.appendLine('\t\t\t<zdanObdobieDo>' + htmlEncode($(this).find("[id^='Pri1r5DatumDo']").val()) + '</zdanObdobieDo>');
            stringBuilder.appendLine('\t\t\t<narok>' + htmlEncode($(this).find("[id^='Pri1r5Vyska']").val()) + '</narok>');
            stringBuilder.appendLine('\t\t\t<odpocitanaCast>' + htmlEncode($(this).find("[id^='Pri1r5Odp']").val()) + '</odpocitanaCast>');
            stringBuilder.appendLine('\t\t</r05>');
            stringBuilder.appendLine('\t\t<r06>' + htmlEncode($(this).find("[id^='Pri1r6']").val()) + '</r06>');
            stringBuilder.appendLine('\t\t<ciele>' + htmlEncode($(this).find("[id^='CieleProjektu']").val()) + '</ciele>');
            stringBuilder.appendLine('\t\t<r07>' + htmlEncode($(this).find("[id^='Pri1r7']").val()) + '</r07>');
            stringBuilder.appendLine('\t\t<r08>' + htmlEncode($(this).find("[id^='Pri1r8']").val()) + '</r08>');
            stringBuilder.appendLine('\t\t<r09>' + htmlEncode($(this).find("[id^='Pri1r9']").val()) + '</r09>');
            stringBuilder.appendLine('\t</prilPar30cOdpocetVydavkov>');
        });
    }

    stringBuilder.appendLine('\t<pril1bPar30eVydavkyInvesticie>');
    for (var z = 1; z <= 10; z++) {//10 rovnakych riadkov
        if (z < 10) {
            stringBuilder.appendLine('\t\t<r0' + z + '>');
        } else {
            stringBuilder.appendLine('\t\t<r' + z + '>');
        }

        stringBuilder.appendLine('\t\t\t<s01Od>' + htmlEncode($('#Pri1br' + z + 'DatumOd').val()) + '</s01Od>');
        stringBuilder.appendLine('\t\t\t<s01Do>' + htmlEncode($('#Pri1br' + z + 'DatumDo').val()) + '</s01Do>');
        stringBuilder.appendLine('\t\t\t<s02>' + htmlEncode($('#Pri1br' + z + 'Stlpec2').val()) + '</s02>');
        stringBuilder.appendLine('\t\t\t<s03>' + htmlEncode($('#Pri1br' + z + 'Stlpec3').val()) + '</s03>');
        stringBuilder.appendLine('\t\t\t<s04>' + htmlEncode($('#Pri1br' + z + 'Stlpec4').val()) + '</s04>');
        if (z < 10) {
            stringBuilder.appendLine('\t\t</r0' + z + '>');
        } else {
            stringBuilder.appendLine('\t\t</r' + z + '>');
        }
    }
    stringBuilder.appendLine('\t\t<r11>' + htmlEncode($('#Pri1br11Spolu').val()) + '</r11>');
    stringBuilder.appendLine('\t\t<r12>' + htmlEncode($('#Pri1br12Plan').val()) + '</r12>');

    stringBuilder.appendLine('\t</pril1bPar30eVydavkyInvesticie>');

    // DPFO B 2026: kazda sportova organizacia = samostatny pril1cPar30caVydavkySport,
    // VydavkySport (r01-r08) iba v prvom vyskyte - opakovacia sekcia layoutRow43595
    var sportOrgCount = $('div[id^=layoutRow43595]').length;
    if (sportOrgCount < 1) sportOrgCount = 1;
    for (var so = 1; so <= sportOrgCount; so++) {
        var soOdsad = '\t\t';
        stringBuilder.appendLine('\t<pril1cPar30caVydavkySport>');
        if (so == 1) {
            stringBuilder.appendLine('\t\t<VydavkySport>');
            for (var z = 1; z <= 5; z++) {//5 rovnakych riadkov
                stringBuilder.appendLine('\t\t\t<r0' + z + '>');
                stringBuilder.appendLine('\t\t\t\t<s01Od>' + htmlEncode($('#Pri1cr' + z + 'DatumOd').val()) + '</s01Od>');
                stringBuilder.appendLine('\t\t\t\t<s01Do>' + htmlEncode($('#Pri1cr' + z + 'DatumDo').val()) + '</s01Do>');
                stringBuilder.appendLine('\t\t\t\t<s02>' + htmlEncode($('#Pri1cr' + z + 'Stlpec2').val()) + '</s02>');
                stringBuilder.appendLine('\t\t\t\t<s03>' + htmlEncode($('#Pri1cr' + z + 'Stlpec3').val()) + '</s03>');
                stringBuilder.appendLine('\t\t\t</r0' + z + '>');
            }
            stringBuilder.appendLine('\t\t\t<r06>' + htmlEncode($('#Pri1cr6Stlpec3').val()) + '</r06>');
            stringBuilder.appendLine('\t\t\t<r07>' + htmlEncode($('#Pri1cr7Stlpec3').val()) + '</r07>');
            stringBuilder.appendLine('\t\t\t<r08>' + htmlEncode($('#Pri1cr8Stlpec3').val()) + '</r08>');
            stringBuilder.appendLine('\t\t</VydavkySport>');
        }
        stringBuilder.appendLine(soOdsad + '<sportOrganizacia>');
        stringBuilder.appendLine(soOdsad + '\t<cisloOrg>' + so + '</cisloOrg>');
        stringBuilder.appendLine(soOdsad + '\t<datumZaciatku>' + htmlEncode(getPageValue1Xml(so, 'DatumPril1c')) + '</datumZaciatku>');
        stringBuilder.appendLine(soOdsad + '\t<ico>' + htmlEncode(getPageValue1Xml(so, 'tbicoPril1c')) + '</ico>');
        stringBuilder.appendLine(soOdsad + '\t<nazov>' + htmlEncode(getPageValue1Xml(so, 'tbNazovPril1c')) + '</nazov>');
        stringBuilder.appendLine(soOdsad + '\t<adresa>');
        stringBuilder.appendLine(soOdsad + '\t\t<ulica>' + htmlEncode(getPageValue1Xml(so, 'tbUlicaPril1c')) + '</ulica>');
        stringBuilder.appendLine(soOdsad + '\t\t<cislo>' + htmlEncode(getPageValue1Xml(so, 'tbCisloDomuPril1c')) + '</cislo>');
        stringBuilder.appendLine(soOdsad + '\t\t<psc>' + htmlEncode(getPageValue1Xml(so, 'tbPSCPril1c')) + '</psc>');
        stringBuilder.appendLine(soOdsad + '\t\t<obec>' + htmlEncode(getPageValue1Xml(so, 'tbObecPril1c')) + '</obec>');
        stringBuilder.appendLine(soOdsad + '\t</adresa>');
        stringBuilder.appendLine(soOdsad + '</sportOrganizacia>');
        stringBuilder.appendLine('\t</pril1cPar30caVydavkySport>');
    }

    stringBuilder.appendLine('\t<pril2PodielyNaZisku>');
    stringBuilder.appendLine('\t\t<pr1>' + htmlEncode($('#tbPr2S1_01').val()) + '</pr1>');
    stringBuilder.appendLine('\t\t<pr2>' + htmlEncode($('#tbPr2S1_02').val()) + '</pr2>');
    stringBuilder.appendLine('\t\t<pr3>' + htmlEncode($('#tbPr2S1_03').val()) + '</pr3>');
    stringBuilder.appendLine('\t\t<pr4>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr2S1_04').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr2S2_04').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr4>');
    stringBuilder.appendLine('\t\t<pr5>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr2S1_05').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr2S2_05').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr5>');
    stringBuilder.appendLine('\t\t<pr6>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr2S1_06').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr2S2_06').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr6>');
    stringBuilder.appendLine('\t\t<pr7>' + htmlEncode($('#tbPr2_07').val()) + '</pr7>');
    stringBuilder.appendLine('\t\t<pr8>' + htmlEncode($('#tbPr2_08').val()) + '</pr8>');
    stringBuilder.appendLine('\t\t<pr9>' + htmlEncode($('#tbPr2_09').val()) + '</pr9>');
    stringBuilder.appendLine('\t\t<pr10>' + htmlEncode($('#tbPr2_10').val()) + '</pr10>');
    stringBuilder.appendLine('\t\t<pr11>' + htmlEncode($('#tbPr2_11').val()) + '</pr11>');
    stringBuilder.appendLine('\t\t<pr12>' + htmlEncode($('#tbPr2_12').val()) + '</pr12>');
    stringBuilder.appendLine('\t\t<pr13>' + htmlEncode($('#tbPr2_13').val()) + '</pr13>');
    stringBuilder.appendLine('\t\t<pr14>' + htmlEncode($('#tbPr2_14').val()) + '</pr14>');
    stringBuilder.appendLine('\t\t<pr15>' + htmlEncode($('#tbPr2_15').val()) + '</pr15>');
    stringBuilder.appendLine('\t\t<pr16>' + htmlEncode($('#tbPr2_16').val()) + '</pr16>');
    stringBuilder.appendLine('\t\t<pr17>' + htmlEncode($('#tbPr2_17').val()) + '</pr17>');
    stringBuilder.appendLine('\t\t<pr18>' + htmlEncode($('#tbPr2_18').val()) + '</pr18>');
    stringBuilder.appendLine('\t\t<pr19>' + htmlEncode($('#tbPr2S1_19').val()) + '</pr19>');
    stringBuilder.appendLine('\t\t<pr20>' + htmlEncode($('#tbPr2S1_20').val()) + '</pr20>');
    stringBuilder.appendLine('\t\t<pr21>' + htmlEncode($('#tbPr2S1_21').val()) + '</pr21>');
    stringBuilder.appendLine('\t\t<pr22>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr2S1_22').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr2S2_22').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr22>');
    stringBuilder.appendLine('\t\t<pr23>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr2S1_23').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr2S2_23').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr23>');
    stringBuilder.appendLine('\t\t<pr24>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr2S1_24').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr2S2_24').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr24>');
    stringBuilder.appendLine('\t\t<pr25>' + htmlEncode($('#tbPr2_25').val()) + '</pr25>');
    stringBuilder.appendLine('\t\t<pr26>' + htmlEncode($('#tbPr2_26').val()) + '</pr26>');
    stringBuilder.appendLine('\t\t<pr27>' + htmlEncode($('#tbPr2_27').val()) + '</pr27>');
    stringBuilder.appendLine('\t\t<pr28>' + htmlEncode($('#tbPr2_28').val()) + '</pr28>');

    stringBuilder.appendLine('\t</pril2PodielyNaZisku>');

    stringBuilder.appendLine('\t<pril3VynosyZDlhopisov>');
    stringBuilder.appendLine('\t\t<pr1>' + htmlEncode($('#tbPr3_01').val()) + '</pr1>');
    stringBuilder.appendLine('\t\t<pr2>' + htmlEncode($('#tbPr3_02').val()) + '</pr2>');
    stringBuilder.appendLine('\t\t<pr3>' + htmlEncode($('#tbPr3_03').val()) + '</pr3>');
    stringBuilder.appendLine('\t\t<pr4>' + htmlEncode($('#tbPr3_04').val()) + '</pr4>');
    stringBuilder.appendLine('\t\t<pr5>' + htmlEncode($('#tbPr3_05').val()) + '</pr5>');
    stringBuilder.appendLine('\t\t<pr6>' + htmlEncode($('#tbPr3_06').val()) + '</pr6>');
    stringBuilder.appendLine('\t\t<pr7>' + htmlEncode($('#tbPr3_07').val()) + '</pr7>');
    stringBuilder.appendLine('\t\t<pr8>' + htmlEncode($('#tbPr3_08').val()) + '</pr8>');
    stringBuilder.appendLine('\t\t<pr9>' + htmlEncode($('#tbPr3_09').val()) + '</pr9>');
    stringBuilder.appendLine('\t\t<pr10>' + htmlEncode($('#tbPr3_10').val()) + '</pr10>');
    stringBuilder.appendLine('\t\t<pr11>' + htmlEncode($('#tbPr3_11').val()) + '</pr11>');
    stringBuilder.appendLine('\t\t<pr12>' + htmlEncode($('#tbPr3_12').val()) + '</pr12>');
    stringBuilder.appendLine('\t\t<pr13>' + htmlEncode($('#tbPr3_13').val()) + '</pr13>');
    stringBuilder.appendLine('\t\t<pr14>' + htmlEncode($('#tbPr3_14').val()) + '</pr14>');
    stringBuilder.appendLine('\t</pril3VynosyZDlhopisov>');
    stringBuilder.appendLine('\t<socZdravPoistenie>');
    stringBuilder.appendLine('\t\t<pr1>');
    stringBuilder.appendLine('\t\t\t<s1>' + htmlEncode($('#tbPr4S1').val()) + '</s1>');
    stringBuilder.appendLine('\t\t\t<s2>' + htmlEncode($('#tbPr4S2').val()) + '</s2>');
    stringBuilder.appendLine('\t\t</pr1>');
    stringBuilder.appendLine('\t\t<pr2>' + htmlEncode($('#tbPr4_02').val()) + '</pr2>');
    stringBuilder.appendLine('\t\t<pr3>' + htmlEncode($('#tbPr4_03').val()) + '</pr3>');
    stringBuilder.appendLine('\t\t<pr4>' + htmlEncode($('#tbPr4_04').val()) + '</pr4>');
    stringBuilder.appendLine('\t\t<pr5>' + htmlEncode($('#tbPr4_05').val()) + '</pr5>');
    stringBuilder.appendLine('\t\t<pr6>' + htmlEncode($('#tbPr4_06').val()) + '</pr6>');
    stringBuilder.appendLine('\t\t<pr7>' + htmlEncode($('#tbPr4_07').val()) + '</pr7>');
    stringBuilder.appendLine('\t\t<pr8>' + htmlEncode($('#tbPr4_08').val()) + '</pr8>');
    stringBuilder.appendLine('\t\t<pr9>' + htmlEncode($('#tbPr4_09').val()) + '</pr9>');
    stringBuilder.appendLine('\t\t<pr10>' + htmlEncode($('#tbPr4_10').val()) + '</pr10>');
    stringBuilder.appendLine('\t\t<pr11>' + htmlEncode($('#tbPr4_11').val()) + '</pr11>');
    stringBuilder.appendLine('\t\t<pr12>' + htmlEncode($('#tbPr4_12').val()) + '</pr12>');
    stringBuilder.appendLine('\t\t<pr13>' + htmlEncode($('#tbPr4_13').val()) + '</pr13>');
    stringBuilder.appendLine('\t\t<pr14>' + htmlEncode($('#tbPr4_14').val()) + '</pr14>');
    stringBuilder.appendLine('\t\t<pr15>' + htmlEncode($('#tbPr4_15').val()) + '</pr15>');
    stringBuilder.appendLine('\t\t<priPrimoch6ods1a2VediemPU>' + (document.getElementById("chPriPrijmoch").checked ? '1' : '0') + '</priPrimoch6ods1a2VediemPU>');
    stringBuilder.appendLine('\t\t<datum>' + htmlEncode($('#dtpDatumSoc').val()) + '</datum>');
    stringBuilder.appendLine('\t</socZdravPoistenie>');

    stringBuilder.appendLine('</telo>');

    stringBuilder.appendLine('</dokument>');

    return stringBuilder.string();
}

function getPageValue1Xml(page, element) {
    if (page == 1) {
        return $("#" + element).val();
    } else {
        var poradie = page - 1;
        return $("#" + element + "_Repeating_" + poradie).val();
    }
}

function getPageValueCh1Xml(page, element) {
    if (page == 1) {
        return $("#" + element).is(':checked') ? '1' : '0';
    } else {
        var poradie = page - 1;
        return $("#" + element + "_Repeating_" + poradie).is(':checked') ? '1' : '0';
    }
    /* 
    if (page == 1) { 
    return $("#" + element).is(':checked') ? '1' : '0'; 
    } 
    if (page == 2) { 
    return $("#" + element + "1").is(':checked') ? '1' : '0'; 
    } 
    if (page == 3) { 
    return $("#" + element + "3").is(':checked') ? '1' : '0'; 
    } 
    if (page > 3) { 
    var pomocna = (page - 3) + page; 
    return $("#" + element + pomocna).is(':checked') ? '1' : '0'; 
    } 
    */
}


//var xmlNodes;
function loadxmlfinal(text) {
    var xmlNodes = textToXML(text).documentElement.childNodes;
    for (var i = 0; i < xmlNodes.length; i++) {
        var aNode = xmlNodes[i];
        if (aNode.nodeName == "#text") continue;
        if (aNode.nodeName == "hlavicka") {
            processHlavicka(aNode);
        }
        if (aNode.nodeName == "telo") {
            processTelo(aNode);
        }
    }
}

function processHlavicka(hlavicka) {

    for (var i = 0; i < hlavicka.childNodes.length; i++) {
        var aNode = hlavicka.childNodes[i];
        if (aNode.nodeName == "#text") continue;

        switch (aNode.nodeName) {
            case 'dic': $('#cmbDic1').val(getNodeValue(aNode)); break;
            case 'datumNarodenia': $('#dtpDatumNarodenia2').val(upravdatum(getNodeValue(aNode))); break;
            case 'typDP':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "rdp") $("#rbDruhVykazuRiadny").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                    if (bNode.nodeName == "odp") $("#rbDruhVykazuOpravny").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                    if (bNode.nodeName == "ddp") $("#rbDruhVykazuDodatocny").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                }
                break;
            case 'zdanovacieObdobie':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "rok") $('#cmbRok').val(getNodeValue(bNode));
                    if (bNode.nodeName == "datumDDP") $('#dtpDatumDDP').val(upravdatum(getNodeValue(bNode))).focusout();
                }
                break;
            case 'skNace':
                var skNaceValue = "";
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "k1") skNaceValue = getNodeValue(bNode);
                    if (bNode.nodeName == "k2") skNaceValue = skNaceValue + getNodeValue(bNode);
                    if (bNode.nodeName == "k3") skNaceValue = skNaceValue + getNodeValue(bNode);
                    //if (bNode.nodeName == "cinnost") $('#DPFOB2011_DanovePriznanie_FOB_1tbHlavnaPrevaznaCinnost').val(getNodeValue(bNode).replace(/%0A/g, '\n'));
                }
                $('#cmbSKNACE3').val(skNaceValue);
                break;

            case 'priezvisko': $('#tbPriezvisko4').val(getNodeValue(aNode)); break;
            case 'meno': $('#tbMeno5').val(getNodeValue(aNode)); break;
            case 'titul': $('#tbTitul6').val(getNodeValue(aNode)); break;
            case 'titulZa': $('#tbTitul62').val(getNodeValue(aNode)); break;

            case 'adresaTrvPobytu':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "ulica") $('#tbUlica7').val(getNodeValue(bNode));
                    if (bNode.nodeName == "cislo") $('#tbCisloDomu8').val(getNodeValue(bNode));
                    if (bNode.nodeName == "psc") $('#tbPSC9').val(getNodeValue(bNode));
                    if (bNode.nodeName == "obec") $('#tbObec10').val(getNodeValue(bNode));
                    if (bNode.nodeName == "stat") $('#tbStat11').val(getNodeValue(bNode));
                }
                break;
            case 'nerezident':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "nerezident") $("#cbNerezident").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                    if (bNode.nodeName == "datumOd") $('#nerezidentOd').val(getNodeValue(bNode));
                    if (bNode.nodeName == "datumDo") $('#nerezidentDo').val(getNodeValue(bNode));
                    if (bNode.nodeName == "TIN") $('#TIN').val(getNodeValue(bNode));
                }
            case 'kontrolaPar2': document.getElementById("cbPrepojenie").checked = (getNodeValue(aNode) == '1' ? true : false); break;

            case 'adresaObvPobytu':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "ulica") $('#tbUlica14').val(getNodeValue(bNode));
                    if (bNode.nodeName == "cislo") $('#tbCisloDomu15').val(getNodeValue(bNode));
                    if (bNode.nodeName == "psc") $('#tbPSC16').val(getNodeValue(bNode));
                    if (bNode.nodeName == "obec") $('#tbObec17').val(getNodeValue(bNode));
                }
                break;

            case 'zastupca':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "priezvisko") $('#tbPriezvisko18').val(getNodeValue(bNode));
                    if (bNode.nodeName == "meno") $('#tbMeno19').val(getNodeValue(bNode));
                    if (bNode.nodeName == "titul") $('#tbTitulPred20').val(getNodeValue(bNode));
                    if (bNode.nodeName == "titulZa") $('#tbTitulZa20').val(getNodeValue(bNode));
                    if (bNode.nodeName == "rodneCislo") {
                        $('#t21_1RC').val(getNodeValue(bNode).substr(0, 6));
                        $('#t21_2RC').val(getNodeValue(bNode).substr(6));
                    }
                    if (bNode.nodeName == "ulica") $('#tbUlica22').val(getNodeValue(bNode));
                    if (bNode.nodeName == "cislo") $('#tbCislo23').val(getNodeValue(bNode));
                    if (bNode.nodeName == "psc") $('#tbPSC24').val(getNodeValue(bNode));
                    if (bNode.nodeName == "obec") $('#tbObec25').val(getNodeValue(bNode));
                    if (bNode.nodeName == "stat") $('#tbStat26').val(getNodeValue(bNode));

                    if (bNode.nodeName == "tel") {
                        var index = getNodeValue(bNode).indexOf('/');
                        $('#tbTelCislo27').val(getNodeValue(bNode));
                    }
                    if (bNode.nodeName == "email") $('#tbEmail28').val(getNodeValue(bNode));
                }
                break;

            default: break;
        } // end switch
    } // end for
}

function processTelo(telo) {
    var pril1cLoaded = false; // pril1cPar30caVydavkySport - prvy vyskyt uz spracovany
    var pril1cOrgIdx = 0;     // poradie sportovej organizacie cez vsetky vyskyty
    for (var i = 0; i < telo.childNodes.length; i++) {
        var aNode = telo.childNodes[i];
        if (aNode.nodeName == "#text") continue;

        switch (aNode.nodeName) {
            case 'r29': document.getElementById("cbr29").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'r30': $('#t30').val(getNodeValue(aNode)); break;
            case 'r31':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "priezviskoMeno") $('#r31_1').val(getNodeValue(bNode));
                    if (bNode.nodeName == "rodneCislo") {
                        if (getNodeValue(bNode).length >= 9) {
                            $('#r31_2a').val(getNodeValue(bNode).substr(0, 6));
                            $('#r31_2b').val(getNodeValue(bNode).substr(6));
                        } else {
                            $('#r31_2a').val(getNodeValue(bNode).substr(0, 4));
                            $('#r31_2b').val(getNodeValue(bNode).substr(4));
                        }
                    }
                }
                break;
            case 'r32':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "uplatnujemNCZDNaManzela") document.getElementById("r32_1").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "vlastnePrijmy") $('#r32_2').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pocetMesiacov") $('#r32_3').val(getNodeValue(bNode));
                }
                break;

            case 'r33': //opakovacie polia
                var dietaCount = 0;

                removeSections('layoutRow43486');

                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "dieta") {
                        dietaCount++;
                        if (dietaCount > 4)
                            if (j != 0) {
                                var addButton = $('div[id^=layoutRow43486]').last().find('#addSectionlayoutRow43486');//34277 neexistuje
                                addSection(4, 20, addButton);
                            }
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "priezviskoMeno") setPageValue1Xml(dietaCount, 'r33Priezvisko_1', getNodeValue(cNode));
                            if (cNode.nodeName == "rodneCislo") {
                                if (getNodeValue(cNode).length >= 9) {
                                    setPageValue1Xml(dietaCount, 'r33RodCislo_2a', getNodeValue(cNode).substr(0, 6));
                                    setPageValue1Xml(dietaCount, 'r33RodCislo_2b', getNodeValue(cNode).substr(6));
                                } else {
                                    setPageValue1Xml(dietaCount, 'r33RodCislo_2a', getNodeValue(cNode).substr(0, 4));
                                    setPageValue1Xml(dietaCount, 'r33RodCislo_2b', getNodeValue(cNode).substr(4));
                                }
                            }
                            if (cNode.nodeName == "m00") setPageValueCh1Xml(dietaCount, 'cbM00_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m01") setPageValueCh1Xml(dietaCount, 'cbM01_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m02") setPageValueCh1Xml(dietaCount, 'cbM02_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m03") setPageValueCh1Xml(dietaCount, 'cbM03_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m04") setPageValueCh1Xml(dietaCount, 'cbM04_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m05") setPageValueCh1Xml(dietaCount, 'cbM05_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m06") setPageValueCh1Xml(dietaCount, 'cbM06_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m07") setPageValueCh1Xml(dietaCount, 'cbM07_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m08") setPageValueCh1Xml(dietaCount, 'cbM08_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m09") setPageValueCh1Xml(dietaCount, 'cbM09_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m10") setPageValueCh1Xml(dietaCount, 'cbM10_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m11") setPageValueCh1Xml(dietaCount, 'cbM11_1', getNodeValue(cNode));
                            if (cNode.nodeName == "m12") setPageValueCh1Xml(dietaCount, 'cbM12_1', getNodeValue(cNode));

                        }

                    }

                }

                break;


            case 'r33a': document.getElementById("r33a").checked = (getNodeValue(aNode) == '1' ? true : false); break; //checkbox
            case 'uplatnujemPar33Ods8': document.getElementById("cb34_Uplatnujem").checked = (getNodeValue(aNode) == '1' ? true : false); break; //checkbox
            case 'r34':

                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "priezviskoMeno") $('#r34Priezvisko_1').val(getNodeValue(bNode));
                    if (bNode.nodeName == "rodneCislo") {
                        $('#r34RodCislo_2a').val(getNodeValue(bNode).substr(0, 6));
                        $('#r34RodCislo_2b').val(getNodeValue(bNode).substr(6));
                    }
                    if (bNode.nodeName == "m00") document.getElementById("cbM00_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m01") document.getElementById("cbM01_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m02") document.getElementById("cbM02_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m03") document.getElementById("cbM03_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m04") document.getElementById("cbM04_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m05") document.getElementById("cbM05_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m06") document.getElementById("cbM06_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m07") document.getElementById("cbM07_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m08") document.getElementById("cbM08_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m09") document.getElementById("cbM09_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m10") document.getElementById("cbM10_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m11") document.getElementById("cbM11_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "m12") document.getElementById("cbM12_1_OO").checked = (getNodeValue(bNode) == '1' ? true : false);

                    if (bNode.nodeName == "druhaOsobaPodalaDPvSR") document.getElementById("cb34_Oznamujem").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "dokladRocZuct") document.getElementById("cbVykonane_RZP").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "dokladVyskaDane") document.getElementById("cbPreukazujuce_ZDP").checked = (getNodeValue(bNode) == '1' ? true : false);//checkbox

                }
                break;

            case 'r34a': $('#r34aZakladDane').val(getNodeValue(aNode)); break;


            //case 'r34a':
            //    $('#r34aDatumZavCin').val(upravdatum(getNodeValue(aNode))); //datumove pole
            //    break;
            case 'r35':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "uplatDanBonusZaplatUroky") document.getElementById("r35_1").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "zaplateneUroky") $('#r35_2').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pocetMesiacov") $('#r35_3').val(getNodeValue(bNode));
                    if (bNode.nodeName == "datumZacatiaUroceniaUveru") $('#r35Datum').val(getNodeValue(bNode));
                    if (bNode.nodeName == "datumUzavretiaZmluvyOUvere") $('#datumZmluvaUver').val(getNodeValue(bNode));
                }
                break;
            case 'r36': $('#r36').val(getNodeValue(aNode)); break; //pole
            case 'r36a': $('#r36a').val(getNodeValue(aNode)); break;
            case 'r37': $('#r37').val(getNodeValue(aNode)); break;
            case 'r38': $('#r38').val(getNodeValue(aNode)); break;

            case 'tabulka1':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "t1r1") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R1S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R1S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r2") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R2S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R2S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r3") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R3S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R3S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r4") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R4S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R4S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r5") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R5S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R5S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r6") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R6S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R6S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r7") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R7S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R7S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r8") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R8S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R8S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r9") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R9S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R9S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r10") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R10S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R10S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r11") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R11S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R11S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r12") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R12S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R12S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r13") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1R13S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1R13S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                }
                break;



            case 'mikrodanovnikPar2w': document.getElementById("cbMicroDanovnik").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'vydavkyPar6ods11_ods1a2': document.getElementById("cbPriPrijmoch11Ods6Zak1a2").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'vydavkyPar6ods11_ods3': document.getElementById("cbPriPrijmoch11Ods6Zak3").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'vydavkyPar6ods11_ods4': document.getElementById("cbPriPrijmoch11Ods6Zak4").checked = (getNodeValue(aNode) == '1' ? true : false); break;

            case 'vydavkyPar6ods10_ods1a2': document.getElementById("cbPriPrijmoch10Ods6Zak1a2").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'vydavkyPar6ods10_ods4': document.getElementById("cbPriPrijmoch10Ods6Zak4").checked = (getNodeValue(aNode) == '1' ? true : false); break;

            case 'vydavkyPoistPar6ods11_ods1a2': $('#tbPrekazatenePoistne').val(getNodeValue(aNode)); break;

            case 'uplatnujemPar17ods17_ods1a2': document.getElementById("cbPriPrijmoch17Ods6Zak1a2").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'uplatnujemPar17ods17_ods3a4': document.getElementById("cbPriPrijmoch17Ods6Zak3a4").checked = (getNodeValue(aNode) == '1' ? true : false); break;

            case 'ukoncujemUplatnovaniePar17ods17_ods1a2': document.getElementById("cbUkoncPriPrijmoch17Ods6Zak1a2").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'ukoncujemUplatnovaniePar17ods17_ods3a4': document.getElementById("cbUkoncPriPrijmoch17Ods6Zak3a4").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'zdanitelnePrijmyPar6ods1': $('#tbZdanPrijmy').val(getNodeValue(aNode)); break;

            case 'tabulka1a':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "t1r1") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1aR1S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1aR1S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r2") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1aR2S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1aR2S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r3") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1aR3S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1aR3S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r4") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1aR4S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1aR4S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r5") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1aR5S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1aR5S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r6") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1aR6S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1aR6S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                }
                break;

            case 'tabulka1b':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "t1r1") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1bR1S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1bR1S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t1r2") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t1bR2S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t1bR2S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                }
                break;


            case 'r39': $('#t39').val(getNodeValue(aNode)); break;
            case 'r40': $('#t40').val(getNodeValue(aNode)); break;
            case 'r41': $('#t41').val(getNodeValue(aNode)); break;
            case 'r42': $('#t42').val(getNodeValue(aNode)); break;
            case 'r43': $('#t43').val(getNodeValue(aNode)); break;
            case 'r44': $('#t44').val(getNodeValue(aNode)); break;
            case 'r45': $('#t45').val(getNodeValue(aNode)); break;
            case 'r46': $('#t46').val(getNodeValue(aNode)); break;
            case 'r47':
                var udaje = aNode.getElementsByTagName('udaje')[0];
                $("#R2_47").val(getElementsValXml(udaje.getElementsByTagName('r02')[0]));
                $("#R3_47").val(getElementsValXml(udaje.getElementsByTagName('r03')[0]));
                $("#R4_47").val(getElementsValXml(udaje.getElementsByTagName('r04')[0]));
                break;
            case 'r48':
                var udaje = aNode.getElementsByTagName('udaje')[0];
                $("#R2_48").val(getElementsValXml(udaje.getElementsByTagName('r02')[0]));
                $("#R3_48").val(getElementsValXml(udaje.getElementsByTagName('r03')[0]));
                $("#R4_48").val(getElementsValXml(udaje.getElementsByTagName('r04')[0]));
                break;
            case 'r49':
                var udaje = aNode.getElementsByTagName('udaje')[0];
                $("#R2_49").val(getElementsValXml(udaje.getElementsByTagName('r02')[0]));
                $("#R3_49").val(getElementsValXml(udaje.getElementsByTagName('r03')[0]));
                $("#R4_49").val(getElementsValXml(udaje.getElementsByTagName('r04')[0]));
                break;
            case 'r50':
                var udaje = aNode.getElementsByTagName('udaje')[0];
                $("#R2_50").val(getElementsValXml(udaje.getElementsByTagName('r02')[0]));
                $("#R3_50").val(getElementsValXml(udaje.getElementsByTagName('r03')[0]));
                $("#R4_50").val(getElementsValXml(udaje.getElementsByTagName('r04')[0]));
                break;
            case 'r50a':
                var udaje = aNode.getElementsByTagName('udaje')[0];
                $("#R2_50a").val(getElementsValXml(udaje.getElementsByTagName('r02')[0]));
                $("#R4_50a").val(getElementsValXml(udaje.getElementsByTagName('r04')[0]));
                break;
            case 'r51': $('#t51').val(getNodeValue(aNode)); break;
            case 'r52': $('#t52').val(getNodeValue(aNode)); break;
            case 'r53': $('#t53').val(getNodeValue(aNode)); break;
            case 'r54': $('#t54').val(getNodeValue(aNode)); break;
            case 'r54a': $('#t54a').val(getNodeValue(aNode)); break;
            case 'r55': $('#t55').val(getNodeValue(aNode)); break;
            case 'r56': $('#t56').val(getNodeValue(aNode)); break;
            case 'r57': $('#t57').val(getNodeValue(aNode)); break;
            case 'r58': $('#t58').val(getNodeValue(aNode)); break;
            case 'r59': $('#t59').val(getNodeValue(aNode)); break;
            case 'r60': $('#t60').val(getNodeValue(aNode)); break;
            case 'r61': $('#t61').val(getNodeValue(aNode)); break;
            case 'r62': $('#t62').val(getNodeValue(aNode)); break;
            case 'r63': $('#t63').val(getNodeValue(aNode)); break;
            case 'r64': $('#t64').val(getNodeValue(aNode)); break;
            case 'r65': $('#t65').val(getNodeValue(aNode)); break;

            case 'tabulka2':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "t2r1") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R1S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R1S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r2") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R2S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R2S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r3") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R3S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R3S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r4") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R4S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R4S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r5") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R5S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R5S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r6") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R6S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R6S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r7") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R7S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R7S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r8") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R8S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R8S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r9") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R9S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R9S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r10") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R10S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R10S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r11") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R11S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t2R11S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t2r12") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t2R12S1').val(getNodeValue(bNode.childNodes[k]));
                            //if (bNode.childNodes[k].nodeName == "s2") $('#t2R12S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    //if (bNode.nodeName == "t2r13") {
                    //    for (var k = 0; k < bNode.childNodes.length; k++) {
                    //        if (bNode.childNodes[k].nodeName == "s1") $('#t2R13S1').val(getNodeValue(bNode.childNodes[k]));
                    //    }
                    //}
                }
                break;

            case 'r66': $('#t66').val(getNodeValue(aNode)); break;
            case 'r67': $('#t67').val(getNodeValue(aNode)); break;
            case 'r68': $('#t68').val(getNodeValue(aNode)); break;

            case 'tabulka3':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "t3r1") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R1S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R1S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r2") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R2S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R2S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r3") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R3S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R3S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r4") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R4S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R4S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r5") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R5S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R5S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r6") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R6S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R6S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r7") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R7S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R7S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r8") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R8S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R8S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r9") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R9S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R9S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r10") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R10S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R10S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r11") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R11S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R11S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r12") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R12S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R12S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r13") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R13S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R13S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r14") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R14S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R14S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r15") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R15S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R15S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r16") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R16S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R16S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r17") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R17S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R17S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r18") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R18S1').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                    if (bNode.nodeName == "t3r19") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            if (bNode.childNodes[k].nodeName == "s1") $('#t3R19S1').val(getNodeValue(bNode.childNodes[k]));
                            if (bNode.childNodes[k].nodeName == "s2") $('#t3R19S2').val(getNodeValue(bNode.childNodes[k]));
                        }
                    }
                }
                break;
            case 'r69': $('#t69').val(getNodeValue(aNode)); break;
            case 'r70': $('#t70').val(getNodeValue(aNode)); break;
            case 'r71': $('#t71').val(getNodeValue(aNode)); break;
            case 'r72': $('#t72').val(getNodeValue(aNode)); break;
            case 'r73': $('#t73').val(getNodeValue(aNode)); break;
            case 'r74': $('#t74').val(getNodeValue(aNode)); break;
            case 'r75': $('#t75').val(getNodeValue(aNode)); break;

            case 'r77': $('#t77').val(getNodeValue(aNode)); break;
            case 'r78': $('#t78').val(getNodeValue(aNode)); break;
            case 'r79': $('#t79').val(getNodeValue(aNode)); break;
            case 'r80': $('#t80').val(getNodeValue(aNode)); break;
            case 'r81': $('#t81').val(getNodeValue(aNode)); break;
            case 'r82': $('#t82').val(getNodeValue(aNode)).change(); break;
            case 'r83': $('#t83').val(getNodeValue(aNode)); break;
            case 'r84': $('#t84').val(getNodeValue(aNode)); break;
            case 'r85': $('#t85').val(getNodeValue(aNode)).change(); break;
            case 'r86': $('#t86').val(getNodeValue(aNode)); break;
            case 'r87': $('#t87').val(getNodeValue(aNode)); break;
            case 'r88': $('#t88').val(getNodeValue(aNode)); break;
            case 'r89': $('#t89').val(getNodeValue(aNode)); break;
            case 'r90': $('#t90').val(getNodeValue(aNode)); break;
            case 'r91': $('#t91').val(getNodeValue(aNode)); break;
            case 'r92': $('#t92').val(getNodeValue(aNode)); break;
            case 'r93': $('#t93').val(getNodeValue(aNode)); break;
            case 'r94': $('#t94').val(getNodeValue(aNode)); break;
            case 'r95': $('#t95').val(getNodeValue(aNode)); break;
            case 'r96': $('#t96').val(getNodeValue(aNode)); break;
            case 'r97': $('#t97').val(getNodeValue(aNode)).change(); break;
            case 'r98': $('#t98').val(getNodeValue(aNode)); break;
            case 'r99': $('#t99').val(getNodeValue(aNode)); break;
            case 'r100': $('#t100').val(getNodeValue(aNode)).change(); break;
            case 'r101': $('#t101').val(getNodeValue(aNode)); break;
            case 'r102': $('#t102').val(getNodeValue(aNode)); break;
            case 'r103': $('#t103').val(getNodeValue(aNode)); break;
            case 'r104': $('#t104').val(getNodeValue(aNode)); break;
            case 'r105': $('#t105').val(getNodeValue(aNode)); break;
            case 'r106': $('#t106').val(getNodeValue(aNode)); break;
            case 'r107': $('#t107').val(getNodeValue(aNode)).change(); break;
            case 'r108': $('#t108').val(getNodeValue(aNode)); break;
            case 'r109': $('#t109').val(getNodeValue(aNode)); break;
            case 'r110': $('#t110').val(getNodeValue(aNode)).change(); break;
            case 'r111': $('#t111').val(getNodeValue(aNode)); break;
            case 'r112': $('#t112').val(getNodeValue(aNode)); break;
            case 'r113': $('#t113').val(getNodeValue(aNode)); break;
            case 'r114': $('#t114').val(getNodeValue(aNode)); break;
            case 'r115': $('#t115').val(getNodeValue(aNode)); break;
            case 'r116': $('#t116').val(getNodeValue(aNode)); break;
            case 'r116a': $('#t116a').val(getNodeValue(aNode)); break;
            case 'r117': $('#t117').val(getNodeValue(aNode)); break;
            case 'r118': $('#t118').val(getNodeValue(aNode)); break;
            case 'r119': $('#t119').val(getNodeValue(aNode)); break;
            case 'r120': $('#t120').val(getNodeValue(aNode)); break;
            case 'r121': $('#t121').val(getNodeValue(aNode)); break;
            case 'r122': $('#t122').val(getNodeValue(aNode)); break;
            case 'r123': $('#t123').val(getNodeValue(aNode)); break;
            case 'r124': $('#t124').val(getNodeValue(aNode)); break;
            case 'r125': $('#t125').val(getNodeValue(aNode)); break;
            case 'r126': $('#t126').val(getNodeValue(aNode)); break;
            case 'r127': $('#t127').val(getNodeValue(aNode)); break;
            case 'r128': $('#t128').val(getNodeValue(aNode)); break;
            case 'r129': $('#t129').val(getNodeValue(aNode)); break;
            case 'r130': $('#t130').val(getNodeValue(aNode)); break;
            case 'r131': $('#t131').val(getNodeValue(aNode)); break;
            case 'r132': $('#t132').val(getNodeValue(aNode)); break;
            case 'r133': $('#t133').val(getNodeValue(aNode)); break;
            case 'r134': $('#t134').val(getNodeValue(aNode)); break;
            case 'r135': $('#t135').val(getNodeValue(aNode)); break;
            case 'r136': $('#t136').val(getNodeValue(aNode)); break;
            case 'r137': $('#t137').val(getNodeValue(aNode)); break;
            case 'r138': $('#t138').val(getNodeValue(aNode)); break;
            case 'r139': $('#t139').val(getNodeValue(aNode)); break;
            case 'r140': $('#t140').val(getNodeValue(aNode)); break;
            case 'r141': $('#t141').val(getNodeValue(aNode)); break;
            case 'r142': $('#t142').val(getNodeValue(aNode)); break;
            case 'r143': $('#t143').val(getNodeValue(aNode)); break;
            case 'r144': $('#t144').val(getNodeValue(aNode)); break;
            case 'r145': $('#t145').val(getNodeValue(aNode)); break;
            case 'r146': $('#t146').val(getNodeValue(aNode)); break;
            case 'r146a': $('#t146a').val(getNodeValue(aNode)); break;
            case 'r147': $('#t147').val(getNodeValue(aNode)); break;
            case 'r148': $('#t148').val(getNodeValue(aNode)); break;
            case 'r149': document.getElementById("t149").checked = (getNodeValue(aNode) == '1' ? true : false); break;
            case 'r150': $('#t150').val(getNodeValue(aNode)); break;
            case 'r151':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "ico") $('#tbico152').val(getNodeValue(bNode));
                    if (bNode.nodeName == "splnam3per") document.getElementById("cbSplnam3Per").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "neuplatnujemPar50") document.getElementById("cbNeuplatnujem").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "obchodneMeno") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "riadok") {
                                $('#tbObchMeno152').val($('#tbObchMeno152').val() + getNodeValue(cNode));
                            }
                        }
                    }
                    if (bNode.nodeName == "suhlasSoZaslanim") document.getElementById("chbsuhlas").checked = (getNodeValue(bNode) == '1' ? true : false);
                }
                break;
            case 'r152': $('#tbPodiel152').val(getNodeValue(aNode)); break;
            case 'r153':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "neuplatnujemPar50aa") document.getElementById("cbParagraf50aa").checked = (getNodeValue(bNode) == '1' ? true : false);
                    if (bNode.nodeName == "rodicA") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "rodneCislo") {
                                if (getNodeValue(cNode).length >= 9) {
                                    $('#tbRodneCislo153A_1').val(getNodeValue(cNode).substr(0, 6));
                                    $('#tbRodneCislo153A_2').val(getNodeValue(cNode).substr(6));
                                } else {
                                    $('#tbRodneCislo153A_1').val(getNodeValue(cNode).substr(0, 4));
                                    $('#tbRodneCislo153A_2').val(getNodeValue(cNode).substr(4));
                                }
                            }
                            if (cNode.nodeName == "priezvisko") $('#Priezvisko153A').val(getNodeValue(cNode));
                            if (cNode.nodeName == "meno") $('#Meno153A').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "rodicB") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "rodneCislo") {
                                if (getNodeValue(cNode).length >= 9) {
                                    $('#tbRodneCislo153B_1').val(getNodeValue(cNode).substr(0, 6));
                                    $('#tbRodneCislo153B_2').val(getNodeValue(cNode).substr(6));
                                } else {
                                    $('#tbRodneCislo153B_1').val(getNodeValue(cNode).substr(0, 4));
                                    $('#tbRodneCislo153B_2').val(getNodeValue(cNode).substr(4));
                                }
                            }
                            if (cNode.nodeName == "priezvisko") $('#Priezvisko153B').val(getNodeValue(cNode));
                            if (cNode.nodeName == "meno") $('#Meno153B').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "bolZverenyDoStarostlivosti") document.getElementById("chNahrStar").checked = (getNodeValue(bNode) == '1' ? true : false);
                }
                break;

            case 'r151': $('#tbPodiel151').val(getNodeValue(aNode)); break;




            case 'osobitneZaznamy':


                var udajePocet = 0;
                var l = 0;
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName != "#text") {
                        if (bNode.nodeName == "uvadza") $("#cbUvadza").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                        if (bNode.nodeName == "udajeOprijmoch") {
                            if (l == 1) {
                                for (var k = 0; k < bNode.childNodes.length; k++) {
                                    var cNode = bNode.childNodes[k];
                                    if (!cNode.firstChild) continue;
                                    if (cNode.nodeName == "kodStatu") $('#odd13kod').val(getNodeValue(cNode));
                                    if (cNode.nodeName == "druhPrimuPar") $('#odd13Par').val(getNodeValue(cNode));
                                    if (cNode.nodeName == "druhPrimuOds") $('#odd13Ods').val(getNodeValue(cNode));
                                    if (cNode.nodeName == "druhPrimuPis") $('#odd13Pism').val(getNodeValue(cNode));
                                    if (cNode.nodeName == "prijmy") $('#odd13Prijmy').val(getNodeValue(cNode));
                                    if (cNode.nodeName == "vydavky") $('#odd13Vydavky').val(getNodeValue(cNode));
                                    if (cNode.nodeName == "zTohoVydavky") $('#odd13zToho').val(getNodeValue(cNode));
                                }
                            }
                            else {

                                //udajePocet++;
                                for (var k = 0; k < bNode.childNodes.length; k++) {
                                    var cNode = bNode.childNodes[k];
                                    if (!cNode.firstChild) continue;

                                    if (cNode.nodeName == "kodStatu") {
                                        if (l > 6) {
                                            var addButton = $('div[id^=layoutRow43368]').last().find('#addSectionlayoutRow43368');
                                            addSection(6, 20, addButton);
                                        }
                                        $('#odd13kod_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                    }
                                    if (cNode.nodeName == "druhPrimuPar") $('#odd13Par_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                    if (cNode.nodeName == "druhPrimuOds") $('#odd13Ods_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                    if (cNode.nodeName == "druhPrimuPis") $('#odd13Pism_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                    if (cNode.nodeName == "prijmy") $('#odd13Prijmy_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                    if (cNode.nodeName == "vydavky") $('#odd13Vydavky_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                    if (cNode.nodeName == "zTohoVydavky") $('#odd13zToho_Repeating_' + (l - 1)).val(getNodeValue(cNode));
                                }
                            }
                        }

                        if (bNode.nodeName == "rekreaciaPar19ods2") $('#chbRekreacia').attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                        if (bNode.nodeName == "rekreaciaSuma") $('#valRekreacia').val(getNodeValue(bNode).replace(/%0A/g, '\n'));
                        if (bNode.nodeName == "zaznamy") $('#taZaznamy').val(getNodeValue(bNode).replace(/%0A/g, '\n'));
                        l++;
                    }
                }
                break;

            case 'r154': $('#t154').val(getNodeValue(aNode)); break;
            case 'datumVyhlasenia': $('#dtpDatumSpravneUplne').val(upravdatum(getNodeValue(aNode))); break;

            case 'danovyPreplatokBonus':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];

                    if (bNode.nodeName == "vyplatitDanovyBonus") $("#cbVyplatit").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                    if (bNode.nodeName == "vyplatitDanovyBonusUroky") $("#chBonus").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                    if (bNode.nodeName == "vratitDanPreplatok") $("#cbVratenie").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();

                    if (bNode.nodeName == "sposobPlatby") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "poukazka") $("#cbPoukazkaDB").attr("checked", (getNodeValue(cNode) == '1' ? true : false)).change();
                            if (cNode.nodeName == "ucet") $("#cbUcetDB").attr("checked", (getNodeValue(cNode) == '1' ? true : false)).change();
                            if (cNode.nodeName == "ucetZahranicie") $("#cbUcetZah").attr("checked", (getNodeValue(cNode) == '1' ? true : false)).change();
                        }
                    }
                    if (bNode.nodeName == "bankovyUcet") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "IBAN") $('#tbIBAN').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "datum") $('#dtpDatumDB').val(upravdatum(getNodeValue(bNode)));
                }
                break;



                stringBuilder.appendLine('\t<pril1cPar30caVydavkySport>');
                for (var z = 1; z <= 5; z++) {//5 rovnakych riadkov
                    if (z < 5) {
                        stringBuilder.appendLine('\t\t<r0' + z + '>');
                    } else {
                        stringBuilder.appendLine('\t\t<r' + z + '>');
                    }
                    stringBuilder.appendLine('\t\t\t<s01Od>' + htmlEncode($('#Pri1cr' + z + 'DatumOd').val()) + '</s01Od>');
                    stringBuilder.appendLine('\t\t\t<s01Do>' + htmlEncode($('#Pri1cr' + z + 'DatumDo').val()) + '</s01Do>');
                    stringBuilder.appendLine('\t\t\t<s02>' + htmlEncode($('#Pri1cr' + z + 'Stlpec2').val()) + '</s02>');
                    stringBuilder.appendLine('\t\t\t<s03>' + htmlEncode($('#Pri1cr' + z + 'Stlpec3').val()) + '</s03>');
                    if (z < 5) {
                        stringBuilder.appendLine('\t\t</r0' + z + '>');
                    } else {
                        stringBuilder.appendLine('\t\t</r' + z + '>');
                    }
                }
                stringBuilder.appendLine('\t\t<r06>' + htmlEncode($('#Pri1cr6Stlpec3').val()) + '</r06>');
                stringBuilder.appendLine('\t\t<r07>' + htmlEncode($('#Pri1cr7Stlpec3').val()) + '</r07>');
                stringBuilder.appendLine('\t\t<r08>' + htmlEncode($('#Pri1cr8Stlpec3').val()) + '</r08>');

                stringBuilder.appendLine('\t</pril1cPar30caVydavkySport>');

            case 'pril1cPar30caVydavkySport':
                // DPFO B 2026: pril1cPar30caVydavkySport sa opakuje (1 sportOrganizacia na vyskyt),
                // r01-r08 su vo VydavkySport (iba v prvom vyskyte); stary format ich ma priamo
                var vsNode = aNode.getElementsByTagName('VydavkySport')[0];
                if (!vsNode && aNode.getElementsByTagName('r01')[0]) vsNode = aNode;
                if (vsNode) {
                    for (var rz = 1; rz <= 5; rz++) {
                        var rNode = vsNode.getElementsByTagName('r0' + rz)[0];
                        if (rNode) {
                            $('#Pri1cr' + rz + 'DatumOd').val(upravdatum(getElementsValXml(rNode.getElementsByTagName('s01Od')[0])));
                            $('#Pri1cr' + rz + 'DatumDo').val(upravdatum(getElementsValXml(rNode.getElementsByTagName('s01Do')[0])));
                            $('#Pri1cr' + rz + 'Stlpec2').val(getElementsValXml(rNode.getElementsByTagName('s02')[0]));
                            $('#Pri1cr' + rz + 'Stlpec3').val(getElementsValXml(rNode.getElementsByTagName('s03')[0]));
                        }
                    }
                    $("#Pri1cr6Stlpec3").val(getElementsValXml(vsNode.getElementsByTagName('r06')[0]));
                    $("#Pri1cr7Stlpec3").val(getElementsValXml(vsNode.getElementsByTagName('r07')[0]));
                    $("#Pri1cr8Stlpec3").val(getElementsValXml(vsNode.getElementsByTagName('r08')[0]));
                }
                // sportOrganizacia - opakovacia sekcia layoutRow43595, pocitadlo cez vsetky vyskyty
                if (!pril1cLoaded) {
                    pril1cLoaded = true;
                    pril1cOrgIdx = 0;
                    while ($('div[id^=layoutRow43595]').length > 1) {
                        removeSection(1, $('div[id^=layoutRow43595]').last().find('[id^=removeSectionlayoutRow43595]'));
                    }
                }
                var sportOrgs = aNode.getElementsByTagName('sportOrganizacia');
                for (var so = 0; so < sportOrgs.length; so++) {
                    var sportOrg = sportOrgs[so];
                    pril1cOrgIdx++;
                    var soPage = pril1cOrgIdx;
                    if (soPage > 1) {
                        addSection(1, 9999, $('div[id^=layoutRow43595]').last().find('[id^=addSectionlayoutRow43595]'));
                    }
                    setPageValue1Xml(soPage, 'DatumPril1c', upravdatum(getElementsValXml(sportOrg.getElementsByTagName('datumZaciatku')[0])));
                    setPageValue1Xml(soPage, 'tbicoPril1c', getElementsValXml(sportOrg.getElementsByTagName('ico')[0]));
                    setPageValue1Xml(soPage, 'tbNazovPril1c', getElementsValXml(sportOrg.getElementsByTagName('nazov')[0]));
                    var sportOrgAdresa = sportOrg.getElementsByTagName('adresa')[0];
                    if (sportOrgAdresa) {
                        setPageValue1Xml(soPage, 'tbUlicaPril1c', getElementsValXml(sportOrgAdresa.getElementsByTagName('ulica')[0]));
                        setPageValue1Xml(soPage, 'tbCisloDomuPril1c', getElementsValXml(sportOrgAdresa.getElementsByTagName('cislo')[0]));
                        setPageValue1Xml(soPage, 'tbPSCPril1c', getElementsValXml(sportOrgAdresa.getElementsByTagName('psc')[0]));
                        setPageValue1Xml(soPage, 'tbObecPril1c', getElementsValXml(sportOrgAdresa.getElementsByTagName('obec')[0]));
                    }
                }
                break;

            case 'pril2PodielyNaZisku':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];

                    if (bNode.nodeName == "pr1") $('#tbPr2S1_01').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr2") $('#tbPr2S1_02').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr3") $('#tbPr2S1_03').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr4") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr2S1_04').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr2S2_04').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr5") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr2S1_05').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr2S2_05').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr6") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr2S1_06').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr2S2_06').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr7") $('#tbPr2_07').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr8") $('#tbPr2_08').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr9") $('#tbPr2_09').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr10") $('#tbPr2_10').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr11") $('#tbPr2_11').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr12") $('#tbPr2_12').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr13") $('#tbPr2_13').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr14") $('#tbPr2_14').val(getNodeValue(bNode)).change();
                    if (bNode.nodeName == "pr15") $('#tbPr2_15').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr16") $('#tbPr2_16').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr17") $('#tbPr2_17').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr18") $('#tbPr2_18').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr19") $('#tbPr2S1_19').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr20") $('#tbPr2S1_20').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr21") $('#tbPr2S1_21').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr22") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr2S1_22').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr2S2_22').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr23") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr2S1_23').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr2S2_23').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr24") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr2S1_24').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr2S2_24').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr25") $('#tbPr2_25').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr26") $('#tbPr2_26').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr27") $('#tbPr2_27').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr28") $('#tbPr2_28').val(getNodeValue(bNode));
                }
                break;

            case 'pril3VynosyZDlhopisov':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];
                    if (bNode.nodeName == "pr1") $('#tbPr3_01').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr2") $('#tbPr3_02').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr3") $('#tbPr3_03').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr4") $('#tbPr3_04').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr5") $('#tbPr3_05').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr6") $('#tbPr3_06').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr7") $('#tbPr3_07').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr8") $('#tbPr3_08').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr9") $('#tbPr3_09').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr10") $('#tbPr3_10').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr11") $('#tbPr3_11').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr12") $('#tbPr3_12').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr13") $('#tbPr3_13').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr14") $('#tbPr3_14').val(getNodeValue(bNode));
                }
                break;

            case 'socZdravPoistenie':
                for (var j = 0; j < aNode.childNodes.length; j++) {
                    var bNode = aNode.childNodes[j];

                    if (bNode.nodeName == "pr1") {
                        for (var k = 0; k < bNode.childNodes.length; k++) {
                            var cNode = bNode.childNodes[k];
                            if (cNode.nodeName == "s1") $('#tbPr4S1').val(getNodeValue(cNode));
                            if (cNode.nodeName == "s2") $('#tbPr4S2').val(getNodeValue(cNode));
                        }
                    }
                    if (bNode.nodeName == "pr2") $('#tbPr4_02').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr3") $('#tbPr4_03').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr4") $('#tbPr4_04').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr5") $('#tbPr4_05').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr6") $('#tbPr4_06').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr7") $('#tbPr4_07').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr8") $('#tbPr4_08').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr9") $('#tbPr4_09').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr10") $('#tbPr4_10').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr11") $('#tbPr4_11').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr12") $('#tbPr4_12').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr13") $('#tbPr4_13').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr14") $('#tbPr4_14').val(getNodeValue(bNode));
                    if (bNode.nodeName == "pr15") $('#tbPr4_15').val(getNodeValue(bNode));
                    if (bNode.nodeName == "priPrimoch6ods1a2VediemPU") $("#chPriPrijmoch").attr("checked", (getNodeValue(bNode) == '1' ? true : false)).change();
                    if (bNode.nodeName == "datum") $('#dtpDatumSoc').val(upravdatum(getNodeValue(bNode)));
                }
                break;

            default: break;
        } // end switch
    }

    /*case 'prilPar30cOdpocetVydavkov' :
    $("#ProjektCislo").val(getElementsValXml(aNode.getElementsByTagName('projektCislo')[0]));
    $("#PocetProjektov").val(getElementsValXml(aNode.getElementsByTagName('pocetProjektov')[0]));
    $("#DatumProjektu").val(upravdatum(getElementsValXml(aNode.getElementsByTagName('datumRealizacie')[0])));
    var r01 = aNode.getElementsByTagName('r01')[0];
        $("#Pri1r1DatumOd").val(upravdatum(getElementsValXml(r01.getElementsByTagName('zdanObdobieOd')[0])));
        $("#Pri1r1DatumDo").val(upravdatum(getElementsValXml(r01.getElementsByTagName('zdanObdobieDo')[0])));
        $("#Pri1r1Vyska").val(getElementsValXml(r01.getElementsByTagName('narok')[0]));
        $("#Pri1r1Odp").val(getElementsValXml(r01.getElementsByTagName('odpocitanaCast')[0]));
    var r02 = aNode.getElementsByTagName('r02')[0];
        $("#Pri1r2DatumOd").val(upravdatum(getElementsValXml(r02.getElementsByTagName('zdanObdobieOd')[0])));
        $("#Pri1r2DatumDo").val(upravdatum(getElementsValXml(r02.getElementsByTagName('zdanObdobieDo')[0])));
        $("#Pri1r2Vyska").val(getElementsValXml(r02.getElementsByTagName('narok')[0]));
        $("#Pri1r2Odp").val(getElementsValXml(r02.getElementsByTagName('odpocitanaCast')[0]));
    var r03 = aNode.getElementsByTagName('r03')[0];
        $("#Pri1r3DatumOd").val(upravdatum(getElementsValXml(r03.getElementsByTagName('zdanObdobieOd')[0])));
        $("#Pri1r3DatumDo").val(upravdatum(getElementsValXml(r03.getElementsByTagName('zdanObdobieDo')[0])));
        $("#Pri1r3Vyska").val(getElementsValXml(r03.getElementsByTagName('narok')[0]));
        $("#Pri1r3Odp").val(getElementsValXml(r03.getElementsByTagName('odpocitanaCast')[0]));
    var r04 = aNode.getElementsByTagName('r04')[0];
        $("#Pri1r4DatumOd").val(upravdatum(getElementsValXml(r04.getElementsByTagName('zdanObdobieOd')[0])));
        $("#Pri1r4DatumDo").val(upravdatum(getElementsValXml(r04.getElementsByTagName('zdanObdobieDo')[0])));
        $("#Pri1r4Vyska").val(getElementsValXml(r04.getElementsByTagName('narok')[0]));
        $("#Pri1r4Odp").val(getElementsValXml(r04.getElementsByTagName('odpocitanaCast')[0]));
    var r05 = aNode.getElementsByTagName('r05')[0];
        $("#Pri1r5DatumOd").val(upravdatum(getElementsValXml(r05.getElementsByTagName('zdanObdobieOd')[0])));
        $("#Pri1r5DatumDo").val(upravdatum(getElementsValXml(r05.getElementsByTagName('zdanObdobieDo')[0])));
        $("#Pri1r5Vyska").val(getElementsValXml(r05.getElementsByTagName('narok')[0]));
        $("#Pri1r5Odp").val(getElementsValXml(r05.getElementsByTagName('odpocitanaCast')[0]));
    $("#Pri1r6").val(getElementsValXml(aNode.getElementsByTagName('r06')[0]));
    $("#CieleProjektu").val(htmlDecode(getElementsValXml(aNode.getElementsByTagName('ciele')[0])));
    $("#Pri1r7").val(getElementsValXml(aNode.getElementsByTagName('r07')[0]));
break;*/
    var prilPar30cOdpocetVydavkov = telo.getElementsByTagName('prilPar30cOdpocetVydavkov');

    if (prilPar30cOdpocetVydavkov.length != 0) {
        for (var t = 0; t < prilPar30cOdpocetVydavkov.length; t++) {
            var thisLR = $("[id^='layoutRow43502']:last");//takéto id pre layoutRow vo formulári aktuálne neexistuje (20221206, zz)
            if (t != 0) {
                addSection(1, 999, thisLR.find("[id^='addSectionlayoutRow43502']"));
                var policko = $("[id^='layoutRow43502']:last").find("[id^='Pri1r7']").attr("disabled", true);
                policko.attr("disabled", true);
            }
            var thisLR = $("[id^='layoutRow43502']:last");
            var prilPar30cOdpocetVydavkovXML = prilPar30cOdpocetVydavkov[t];

            thisLR.find("[id^='ProjektCislo']").val(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('projektCislo')[0]));
            thisLR.find("[id^='PocetProjektov']").val(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('pocetProjektov')[0]));
            thisLR.find("[id^='DatumProjektu']").val(upravdatum(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('datumRealizacie')[0])));
            var r01 = prilPar30cOdpocetVydavkovXML.getElementsByTagName('r01')[0];
            thisLR.find("[id^='Pri1r1DatumOd']").val(upravdatum(getElementsValXml(r01.getElementsByTagName('zdanObdobieOd')[0])));
            thisLR.find("[id^='Pri1r1DatumDo']").val(upravdatum(getElementsValXml(r01.getElementsByTagName('zdanObdobieDo')[0])));
            thisLR.find("[id^='Pri1r1Vyska']").val(getElementsValXml(r01.getElementsByTagName('narok')[0]));
            thisLR.find("[id^='Pri1r1Odp']").val(getElementsValXml(r01.getElementsByTagName('odpocitanaCast')[0]));
            var r02 = prilPar30cOdpocetVydavkovXML.getElementsByTagName('r02')[0];
            thisLR.find("[id^='Pri1r2DatumOd']").val(upravdatum(getElementsValXml(r02.getElementsByTagName('zdanObdobieOd')[0])));
            thisLR.find("[id^='Pri1r2DatumDo']").val(upravdatum(getElementsValXml(r02.getElementsByTagName('zdanObdobieDo')[0])));
            thisLR.find("[id^='Pri1r2Vyska']").val(getElementsValXml(r02.getElementsByTagName('narok')[0]));
            thisLR.find("[id^='Pri1r2Odp']").val(getElementsValXml(r02.getElementsByTagName('odpocitanaCast')[0]));
            var r03 = prilPar30cOdpocetVydavkovXML.getElementsByTagName('r03')[0];
            thisLR.find("[id^='Pri1r3DatumOd']").val(upravdatum(getElementsValXml(r03.getElementsByTagName('zdanObdobieOd')[0])));
            thisLR.find("[id^='Pri1r3DatumDo']").val(upravdatum(getElementsValXml(r03.getElementsByTagName('zdanObdobieDo')[0])));
            thisLR.find("[id^='Pri1r3Vyska']").val(getElementsValXml(r03.getElementsByTagName('narok')[0]));
            thisLR.find("[id^='Pri1r3Odp']").val(getElementsValXml(r03.getElementsByTagName('odpocitanaCast')[0]));
            var r04 = prilPar30cOdpocetVydavkovXML.getElementsByTagName('r04')[0];
            thisLR.find("[id^='Pri1r4DatumOd']").val(upravdatum(getElementsValXml(r04.getElementsByTagName('zdanObdobieOd')[0])));
            thisLR.find("[id^='Pri1r4DatumDo']").val(upravdatum(getElementsValXml(r04.getElementsByTagName('zdanObdobieDo')[0])));
            thisLR.find("[id^='Pri1r4Vyska']").val(getElementsValXml(r04.getElementsByTagName('narok')[0]));
            thisLR.find("[id^='Pri1r4Odp']").val(getElementsValXml(r04.getElementsByTagName('odpocitanaCast')[0]));
            var r05 = prilPar30cOdpocetVydavkovXML.getElementsByTagName('r05')[0];
            thisLR.find("[id^='Pri1r5DatumOd']").val(upravdatum(getElementsValXml(r05.getElementsByTagName('zdanObdobieOd')[0])));
            thisLR.find("[id^='Pri1r5DatumDo']").val(upravdatum(getElementsValXml(r05.getElementsByTagName('zdanObdobieDo')[0])));
            thisLR.find("[id^='Pri1r5Vyska']").val(getElementsValXml(r05.getElementsByTagName('narok')[0]));
            thisLR.find("[id^='Pri1r5Odp']").val(getElementsValXml(r05.getElementsByTagName('odpocitanaCast')[0]));
            thisLR.find("[id^='Pri1r6']").val(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('r06')[0]));
            thisLR.find("[id^='CieleProjektu']").val(htmlDecode(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('ciele')[0])));
            thisLR.find("#Pri1r7").val(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('r07')[0]));
            thisLR.find("[id^='Pri1r8']").val(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('r08')[0]));
            thisLR.find("[id^='Pri1r9']").val(getElementsValXml(prilPar30cOdpocetVydavkovXML.getElementsByTagName('r09')[0]));

            if ($('[id^=layoutRow43502]').length == prilPar30cOdpocetVydavkov.length)
                $("#Pri1r7").change();
        }


        // Nastavenie obmedzeni datumov		
        var allLR = $("[id^='layoutRow43502']");

        allLR.each(function () {
            var lr = $(this);


            var date1 = lr.find("[id^='DatumProjektu']");
            var date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2000, 1 - 1, 1));
            date1.val(date1Val);

            var date1 = lr.find("[id^='Pri1r1DatumOd']");
            var date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r1DatumDo']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r2DatumOd']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r2DatumDo']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r3DatumOd']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r3DatumDo']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r4DatumOd']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r4DatumDo']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r5DatumOd']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);

            date1 = lr.find("[id^='Pri1r5DatumDo']");
            date1Val = date1.val();
            date1.datepicker("option", "minDate", new Date(2015, 1 - 1, 1));
            date1.datepicker("option", "maxDate", new Date(2017, 12 - 1, 31));
            date1.val(date1Val);
        });
    } else {
        $('#ProjektCislo').val(0);
        $('#PocetProjektov').val(0);
    }
    //end for

    //zmena 20221206, zz: task293429
    var pril1bPar30eVydavkyInvesticie = telo.getElementsByTagName('pril1bPar30eVydavkyInvesticie');
    if (pril1bPar30eVydavkyInvesticie.length != 0) {
        pril1bPar30eVydavkyInvesticie = pril1bPar30eVydavkyInvesticie[0];
        var r01 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r01')[0];
        $("[id^='Pri1br1DatumOd']").val(upravdatum(getElementsValXml(r01.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br1DatumDo']").val(upravdatum(getElementsValXml(r01.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br1Stlpec2']").val(getElementsValXml(r01.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br1Stlpec3']").val(getElementsValXml(r01.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br1Stlpec4']").val(getElementsValXml(r01.getElementsByTagName('s04')[0]));
        var r02 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r02')[0];
        $("[id^='Pri1br2DatumOd']").val(upravdatum(getElementsValXml(r02.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br2DatumDo']").val(upravdatum(getElementsValXml(r02.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br2Stlpec2']").val(getElementsValXml(r02.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br2Stlpec3']").val(getElementsValXml(r02.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br2Stlpec4']").val(getElementsValXml(r02.getElementsByTagName('s04')[0]));
        var r03 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r03')[0];
        $("[id^='Pri1br3DatumOd']").val(upravdatum(getElementsValXml(r03.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br3DatumDo']").val(upravdatum(getElementsValXml(r03.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br3Stlpec2']").val(getElementsValXml(r03.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br3Stlpec3']").val(getElementsValXml(r03.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br3Stlpec4']").val(getElementsValXml(r03.getElementsByTagName('s04')[0]));
        var r04 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r04')[0];
        $("[id^='Pri1br4DatumOd']").val(upravdatum(getElementsValXml(r04.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br4DatumDo']").val(upravdatum(getElementsValXml(r04.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br4Stlpec2']").val(getElementsValXml(r04.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br4Stlpec3']").val(getElementsValXml(r04.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br4Stlpec4']").val(getElementsValXml(r04.getElementsByTagName('s04')[0]));
        var r05 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r05')[0];
        $("[id^='Pri1br5DatumOd']").val(upravdatum(getElementsValXml(r05.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br5DatumDo']").val(upravdatum(getElementsValXml(r05.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br5Stlpec2']").val(getElementsValXml(r05.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br5Stlpec3']").val(getElementsValXml(r05.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br5Stlpec4']").val(getElementsValXml(r05.getElementsByTagName('s04')[0]));
        var r06 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r06')[0];
        $("[id^='Pri1br6DatumOd']").val(getElementsValXml(r06.getElementsByTagName('s01Od')[0]));
        $("[id^='Pri1br6DatumDo']").val(getElementsValXml(r06.getElementsByTagName('s01Do')[0]));
        $("[id^='Pri1br6Stlpec2']").val(getElementsValXml(r06.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br6Stlpec3']").val(getElementsValXml(r06.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br6Stlpec4']").val(getElementsValXml(r06.getElementsByTagName('s04')[0]));
        var r07 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r07')[0];
        $("[id^='Pri1br7DatumOd']").val(upravdatum(getElementsValXml(r07.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br7DatumDo']").val(upravdatum(getElementsValXml(r07.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br7Stlpec2']").val(getElementsValXml(r07.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br7Stlpec3']").val(getElementsValXml(r07.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br7Stlpec4']").val(getElementsValXml(r07.getElementsByTagName('s04')[0]));
        var r08 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r08')[0];
        $("[id^='Pri1br8DatumOd']").val(upravdatum(getElementsValXml(r08.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br8DatumDo']").val(upravdatum(getElementsValXml(r08.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br8Stlpec2']").val(getElementsValXml(r08.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br8Stlpec3']").val(getElementsValXml(r08.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br8Stlpec4']").val(getElementsValXml(r08.getElementsByTagName('s04')[0]));
        var r09 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r09')[0];
        $("[id^='Pri1br9DatumOd']").val(upravdatum(getElementsValXml(r09.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br9DatumDo']").val(upravdatum(getElementsValXml(r09.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br9Stlpec2']").val(getElementsValXml(r09.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br9Stlpec3']").val(getElementsValXml(r09.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br9Stlpec4']").val(getElementsValXml(r09.getElementsByTagName('s04')[0]));
        var r10 = pril1bPar30eVydavkyInvesticie.getElementsByTagName('r10')[0];
        $("[id^='Pri1br10DatumOd']").val(upravdatum(getElementsValXml(r10.getElementsByTagName('s01Od')[0])));
        $("[id^='Pri1br10DatumDo']").val(upravdatum(getElementsValXml(r10.getElementsByTagName('s01Do')[0])));
        $("[id^='Pri1br10Stlpec2']").val(getElementsValXml(r10.getElementsByTagName('s02')[0]));
        $("[id^='Pri1br10Stlpec3']").val(getElementsValXml(r10.getElementsByTagName('s03')[0]));
        $("[id^='Pri1br10Stlpec4']").val(getElementsValXml(r10.getElementsByTagName('s04')[0]));

        $("[id^='Pri1br11Spolu']").val(getElementsValXml(pril1bPar30eVydavkyInvesticie.getElementsByTagName('r11')[0]));
        $("[id^='Pri1br12Plan']").val(getElementsValXml(pril1bPar30eVydavkyInvesticie.getElementsByTagName('r12')[0]));
    }

}


function upravdatum(datum) {
    datum = datum.replace(/(\s*)/g, '');

    if (datum.length > 0) {
        var part = datum.replace(/\,/g, '.').replace(/\//g, '.').split('.');

        if (part.length > 2) {
            var dd = part[0];
            if (dd.length == 1) {
                dd = '0' + dd;
            }

            var mm = part[1];
            if (mm.length == 1) {
                mm = '0' + mm;
            }

            var yyyy = part[2];
            datum = dd + '.' + mm + '.' + yyyy;
        }
    }

    if (datum.match(new RegExp(/^$|^(((([0])?[1-9])|([1-2][0-9])|([3][0]))[.]((([0])?[13-9])|([1][0-2]))[.]([0-9][0-9][0-9][0-9]))$|^([3][1][.]((([0])?[13578])|([1][02]))[.]([0-9][0-9][0-9][0-9]))$|^(((([0])?[1-9])|([1][0-9])|([2][0-8]))[.]([0])?[2][.]([0-9][0-9][0-9][0-9]))$|^([2][9][.]([0])?[2])[.][0-9][0-9][13579][26]$|^([2][9][.]([0])?[2])[.][0-9][0-9][02468][048]$/)))
        return datum;

    return '';
}


function setPageValue1Xml(page, element, value) {
    if (page == 1) {
        $("#" + element).val(value);
    } else {
        var poradie = page - 1;
        $("#" + element + "_Repeating_" + poradie).val(value);
    }
}

function setPageValueCh1Xml(page, element, value) {
    if (page == 1) {
        document.getElementById(element).checked = (value == '1' ? true : false);
    } else {
        var poradie = page - 1;
        element = element + "_Repeating_" + poradie;
        document.getElementById(element).checked = (value == '1' ? true : false);
    }
}

function getNodeValue(node) {
    if (!node) return "";
    if (!node.firstChild) return "";

    return node.firstChild.nodeValue;
}

// prepisznakyFdf + escapovanie spatnych lomiek (pred) a zatvoriek (po, iba neescapovanych),
// funguje s verziou PFS_ego.js, ktora zatvorky escapuje, aj s tou, ktora nie
function prepisznakyFdf643(str, isupper) {
    if (neprepisovatZnakyFdf || !str) {
        return prepisznakyFdf(str, isupper);
    }
    var vysledok = prepisznakyFdf(String(str).replace(/\\/g, '\\\\'), isupper);
    return vysledok.replace(/(\\*)([()])/g, function (m, lomky, zatvorka) {
        return lomky.length % 2 == 0 ? lomky + '\\' + zatvorka : m;
    });
}

function createfdf(segment, index) {
    var result = null;

    if (segment == 0 && index == 0) {
        result = createMainFdf();
    }
    if (segment == 1) {
        var fdfs = createNfdf().concat(createSportNfdf());
        if (index < fdfs.length) {
            result = fdfs[index];
        }
    }
    return result;
}

function createNfdf() {
    var fdfObsah = new Array();
    var pocetvsetkychsekcii = 1;
    var pocetvsetkychsekcii = $("[id^='layoutRow43502_']").length;
    var pocetsekciinastranu = 1;
    var pocetmaxstran = 10;
    var davka = 0;
    for (var t = 1; t <= pocetvsetkychsekcii; t += (pocetsekciinastranu * pocetmaxstran)) {
        davka = davka + 1;
        var r = 0;
        if ((pocetsekciinastranu * pocetmaxstran * davka) > pocetvsetkychsekcii) {
            r = pocetvsetkychsekcii;
        } else {
            r = pocetsekciinastranu * pocetmaxstran * davka;
        }
        fdfObsah[davka - 1] = createopakovaneNfdf(davka, t, r, pocetsekciinastranu, pocetmaxstran);
    }
    return fdfObsah;
}

function createMainFdf() {
    isFdfUpper = true;
    stringBuilder = new $.StringBuilder();
    stringBuilder.appendLine('%FDF-1.2');
    stringBuilder.appendLine('%âăĎÓ');
    stringBuilder.appendLine('1 0 obj');
    stringBuilder.appendLine('<< /FDF');
    stringBuilder.appendLine('<< /Fields');
    stringBuilder.appendLine('[');
    stringBuilder.appendLine('    << /V(' + prepisznakyFdf643('Tlačivo vytlačené z Portálu FS', false) + ')/T (print)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbDic1').val()) + ')/T (dic)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbZdanPrijmy').val()) + ')/T (zpp)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbZdanPrijmy').val(), 2) + ')/T (zppd)>>');
    if (!!$('#dtpDatumNarodenia2').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumNarodenia2').val().split(".")[0]) + ')/T (02a)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (02a)>>');
    }
    if (!!$('#dtpDatumNarodenia2').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumNarodenia2').val().split(".")[1]) + ')/T (02b)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (02b)>>');
    }
    if (!!$('#dtpDatumNarodenia2').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumNarodenia2').val().split(".")[2]) + ')/T (02c)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (02c)>>');
    }
    stringBuilder.appendLine('    << /V (' + ($('#rbDruhVykazuRiadny').is(':checked') ? 'X' : '') + ')/T (dp1)>>');
    stringBuilder.appendLine('    << /V (' + ($('#rbDruhVykazuOpravny').is(':checked') ? 'X' : '') + ')/T (dp2)>>');
    stringBuilder.appendLine('    << /V (' + ($('#rbDruhVykazuDodatocny').is(':checked') ? 'X' : '') + ')/T (dp3)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbRok').val().substr(2, 2)) + ')/T (rok)>>');
    if (!!$('#dtpDatumDDP').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumDDP').val().split(".")[0]) + ')/T (dz1)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (dz1)>>');
    }
    if (!!$('#dtpDatumDDP').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumDDP').val().split(".")[1]) + ')/T (dz2)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (dz2)>>');
    }
    if (!!$('#dtpDatumDDP').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumDDP').val().split(".")[2].substr(2, 2)) + ')/T (dz3)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (dz3)>>');
    }
    /*stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3').val()) + ')/T (03a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3').val()) + ')/T (03b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3').val()) + ')/T (03c)>>');*/

    if (!!$('#cmbSKNACE3').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3').val().substr(0, 2)) + ')/T (03a)>>	');
    } else {
        stringBuilder.appendLine('    << /V ()/T (03a)>>	');
    }
    if (!!$('#cmbSKNACE3').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3').val().substr(2, 2)) + ')/T (03b)>>	');
    } else {
        stringBuilder.appendLine('    << /V ()/T (03b)>>	');
    }
    if (!!$('#cmbSKNACE3').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3').val().substr(4, 1)) + ')/T (03c)>>	');
    } else {
        stringBuilder.appendLine('    << /V ()/T (03c)>>	');
    }
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbSKNACE3 option:selected').text().substr(8).replace(/&nbsp;/gi, ' ').replace(/\u00a0/g, ' ')) + ')/T (hpc)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPriezvisko4').val()) + ')/T (04)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbMeno5').val()) + ')/T (05)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbTitul6').val()) + ')/T (06a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbTitul62').val()) + ')/T (06b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbUlica7').val()) + ')/T (07)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbCisloDomu8').val()) + ')/T (08)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPSC9').val()) + ')/T (09)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbObec10').val()) + ')/T (10)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbStat11').val()) + ')/T (11)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbNerezident').is(':checked') ? 'X' : '') + ')/T (12a)>>');
    if (!!$('#nerezidentOd').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#nerezidentOd').val().split(".")[0]) + ')/T (12b)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (12b)>>');
    }
    if (!!$('#nerezidentOd').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#nerezidentOd').val().split(".")[1]) + ')/T (12c)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (12c)>>');
    }
    if (!!$('#nerezidentOd').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#nerezidentOd').val().split(".")[2].substr(2, 2)) + ')/T (12d)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (12d)>>');
    }
    if (!!$('#nerezidentDo').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#nerezidentDo').val().split(".")[0]) + ')/T (12e)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (12e)>>');
    }
    if (!!$('#nerezidentDo').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#nerezidentDo').val().split(".")[1]) + ')/T (12f)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (12f)>>');
    }
    if (!!$('#nerezidentDo').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#nerezidentDo').val().split(".")[2].substr(2, 2)) + ')/T (12g)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (12g)>>');
    }
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#TIN').val()) + ')/T (12h)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPrepojenie').is(':checked') ? 'X' : '') + ')/T (13)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbUlica14').val()) + ')/T (14)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbCisloDomu15').val()) + ')/T (15)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPSC16').val()) + ')/T (16)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbObec17').val()) + ')/T (17)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPriezvisko18').val()) + ')/T (18)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbMeno19').val()) + ')/T (19)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbTitulPred20').val()) + ')/T (20a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbTitulZa20').val()) + ')/T (20b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t21_1RC').val()) + ')/T (21a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t21_2RC').val()) + ')/T (21b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbUlica22').val()) + ')/T (22)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbCislo23').val()) + ')/T (23)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPSC24').val()) + ')/T (24)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbObec25').val()) + ')/T (25)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbStat26').val()) + ')/T (26)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbTelCislo27').val()) + ')/T (27)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbEmail28').val()) + ')/T (28)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbr29').is(':checked') ? 'X' : '') + ')/T (29)>>');
    if (!!$('#t30').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t30').val().split(".")[0]) + ')/T (30)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (30)>>');
    }
    if (!!$('#t30').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t30').val().split(".")[1]) + ')/T (30d)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (30d)>>');
    }
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r31_1').val()) + ')/T (31a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r31_2a').val()) + ')/T (31b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r31_2b').val()) + ')/T (31c)>>');
    stringBuilder.appendLine('    << /V (' + ($('#r32_1').is(':checked') ? 'X' : '') + ')/T (32a)>>');

    if (!!$('#r32_2').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r32_2').val().split(".")[0]) + ')/T (32b)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (32b)>>');
    }
    if (!!$('#r32_2').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r32_2').val().split(".")[1]) + ')/T (32c)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (32c)>>');
    }

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r32_3').val()) + ')/T (32d)>>');

    for (i = 0; i < 4; i++) {
        var suffix = i == 0 ? "" : "_Repeating_" + i;
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r33Priezvisko_1' + suffix).val()) + ')/T (33-' + (i + 1) + 'a)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r33RodCislo_2a' + suffix).val()) + ')/T (33-' + (i + 1) + 'b)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r33RodCislo_2b' + suffix).val()) + ')/T (33-' + (i + 1) + 'c)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM00_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e00)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM01_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e01)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM02_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e02)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM03_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e03)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM04_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e04)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM05_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e05)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM06_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e06)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM07_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e07)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM08_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e08)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM09_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e09)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM10_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e10)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM11_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e11)>>');
        stringBuilder.appendLine('    << /V (' + ($('#cbM12_1' + suffix).is(':checked') ? 'X' : '') + ')/T (33-' + (i + 1) + 'e12)>>');
    }

    stringBuilder.appendLine('    << /V (' + ($('#r33a').is(':checked') ? 'X' : '') + ')/T (33a)>>');

    stringBuilder.appendLine('    << /V (' + ($('#cb34_Uplatnujem').is(':checked') ? 'X' : '') + ')/T (34-0)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r34Priezvisko_1').val()) + ')/T (34-1a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r34RodCislo_2a').val()) + ')/T (34-1b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r34RodCislo_2b').val()) + ')/T (34-1c)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM00_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e00)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM01_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e01)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM02_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e02)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM03_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e03)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM04_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e04)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM05_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e05)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM06_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e06)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM07_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e07)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM08_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e08)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM09_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e09)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM10_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e10)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM11_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e11)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbM12_1_OO').is(':checked') ? 'X' : '') + ')/T (34-1e12)>>');

    stringBuilder.appendLine('    << /V (' + ($('#cb34_Oznamujem').is(':checked') ? 'X' : '') + ')/T (34-2)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbVykonane_RZP').is(':checked') ? 'X' : '') + ')/T (34-3)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPreukazujuce_ZDP').is(':checked') ? 'X' : '') + ')/T (34-4)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#r34aZakladDane').val()) + ')/T (34a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#r34aZakladDane').val(), 2) + ')/T (34ad)>>');

    //IV oddiel
    stringBuilder.appendLine('    << /V (' + ($('#r35_1').is(':checked') ? 'X' : '') + ')/T (35a)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#r35_2').val()) + ')/T (35b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#r35_2').val(), 2) + ')/T (35c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r35_3').val()) + ')/T (35d)>>');
    if (!!$('#r35Datum').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r35Datum').val().split(".")[0]) + ')/T (35e)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (35e)>>');
    }
    if (!!$('#r35Datum').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r35Datum').val().split(".")[1]) + ')/T (35f)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (35f)>>');
    }
    if (!!$('#r35Datum').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#r35Datum').val().split(".")[2].substr(2, 2)) + ')/T (35g)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (35g)>>');
    }
    if (!!$('#datumZmluvaUver').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#datumZmluvaUver').val().split(".")[0]) + ')/T (35h)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (35h)>>');
    }
    if (!!$('#datumZmluvaUver').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#datumZmluvaUver').val().split(".")[1]) + ')/T (35i)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (35i)>>');
    }
    if (!!$('#datumZmluvaUver').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#datumZmluvaUver').val().split(".")[2].substr(2, 2)) + ')/T (35j)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (35j)>>');
    }
    //V oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#r36').val()) + ')/T (36)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#r36').val(), 2) + ')/T (36d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#r36a').val()) + ')/T (36a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#r36a').val(), 2) + ')/T (36ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#r37').val()) + ')/T (37)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#r37').val(), 2) + ')/T (37d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#r38').val()) + ')/T (38)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#r38').val(), 2) + ')/T (38d)>>');
    //VI oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R1S1').val()) + ')/T (t111)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R1S1').val(), 2) + ')/T (t111d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R2S1').val()) + ')/T (t112)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R2S1').val(), 2) + ')/T (t112d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R3S1').val()) + ')/T (t113)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R3S1').val(), 2) + ')/T (t113d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R4S1').val()) + ')/T (t114)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R4S1').val(), 2) + ')/T (t114d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R5S1').val()) + ')/T (t115)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R5S1').val(), 2) + ')/T (t115d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R6S1').val()) + ')/T (t116)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R6S1').val(), 2) + ')/T (t116d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R7S1').val()) + ')/T (t117)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R7S1').val(), 2) + ')/T (t117d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R8S1').val()) + ')/T (t118)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R8S1').val(), 2) + ')/T (t118d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R9S1').val()) + ')/T (t119)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R9S1').val(), 2) + ')/T (t119d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R10S1').val()) + ')/T (t11a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R10S1').val(), 2) + ')/T (t11ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R11S1').val()) + ')/T (t11b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R11S1').val(), 2) + ')/T (t11bd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R12S1').val()) + ')/T (t11c)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R12S1').val(), 2) + ')/T (t11cd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R13S1').val()) + ')/T (t11d)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R13S1').val(), 2) + ')/T (t11dd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R1S2').val()) + ')/T (t121)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R1S2').val(), 2) + ')/T (t121d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R2S2').val()) + ')/T (t122)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R2S2').val(), 2) + ')/T (t122d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R3S2').val()) + ')/T (t123)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R3S2').val(), 2) + ')/T (t123d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R4S2').val()) + ')/T (t124)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R4S2').val(), 2) + ')/T (t124d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R5S2').val()) + ')/T (t125)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R5S2').val(), 2) + ')/T (t125d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R6S2').val()) + ')/T (t126)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R6S2').val(), 2) + ')/T (t126d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R7S2').val()) + ')/T (t127)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R7S2').val(), 2) + ')/T (t127d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R8S2').val()) + ')/T (t128)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R8S2').val(), 2) + ')/T (t128d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R9S2').val()) + ')/T (t129)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R9S2').val(), 2) + ')/T (t129d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R10S2').val()) + ')/T (t12a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R10S2').val(), 2) + ')/T (t12ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R11S2').val()) + ')/T (t12b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R11S2').val(), 2) + ')/T (t12bd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R12S2').val()) + ')/T (t12c)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R12S2').val(), 2) + ')/T (t12cd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1R13S2').val()) + ')/T (t12d)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1R13S2').val(), 2) + ')/T (t12dd)>>');
    //koniec tabulky
    //Uplatňujem preukázateľné výdavky z daňovej evidencie podľa § 6 ods. 11 zákona
    stringBuilder.appendLine('    << /V (' + ($('#cbMicroDanovnik').is(':checked') ? 'X' : '') + ')/T (mikrodanovnik)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch11Ods6Zak1a2').is(':checked') ? 'X' : '') + ')/T (p6111)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch11Ods6Zak3').is(':checked') ? 'X' : '') + ')/T (p6113)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch11Ods6Zak4').is(':checked') ? 'X' : '') + ')/T (p6114)>>');
    //Uplatňujem výdavky percentom z príjmov podľa § 6 ods. 10 zákona
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch10Ods6Zak1a2').is(':checked') ? 'X' : '') + ')/T (p6101)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch10Ods6Zak4').is(':checked') ? 'X' : '') + ')/T (p6104)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#tbPrekazatenePoistne').val()) + ')/T (pzp)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPrekazatenePoistne').val(), 2) + ')/T (pzpd)>>');
    //2ch
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch17Ods6Zak1a2').is(':checked') ? 'X' : '') + ')/T (p6171z)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPriPrijmoch17Ods6Zak3a4').is(':checked') ? 'X' : '') + ')/T (p6173z)>>');
    //2ch
    stringBuilder.appendLine('    << /V (' + ($('#cbUkoncPriPrijmoch17Ods6Zak1a2').is(':checked') ? 'X' : '') + ')/T (p6171u)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbUkoncPriPrijmoch17Ods6Zak3a4').is(':checked') ? 'X' : '') + ')/T (p6173u)>>');
    //tabulka 1a
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR1S1').val()) + ')/T (t1a11)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR1S1').val(), 2) + ')/T (t1a11d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR2S1').val()) + ')/T (t1a12)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR2S1').val(), 2) + ')/T (t1a12d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR3S1').val()) + ')/T (t1a13)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR3S1').val(), 2) + ')/T (t1a13d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR4S1').val()) + ')/T (t1a14)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR4S1').val(), 2) + ')/T (t1a14d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR5S1').val()) + ')/T (t1a15)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR5S1').val(), 2) + ')/T (t1a15d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR6S1').val()) + ')/T (t1a16)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR6S1').val(), 2) + ')/T (t1a16d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR1S2').val()) + ')/T (t1a21)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR1S2').val(), 2) + ')/T (t1a21d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR2S2').val()) + ')/T (t1a22)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR2S2').val(), 2) + ')/T (t1a22d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR3S2').val()) + ')/T (t1a23)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR3S2').val(), 2) + ')/T (t1a23d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR4S2').val()) + ')/T (t1a24)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR4S2').val(), 2) + ')/T (t1a24d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR5S2').val()) + ')/T (t1a25)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR5S2').val(), 2) + ')/T (t1a25d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1aR6S2').val()) + ')/T (t1a26)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1aR6S2').val(), 2) + ')/T (t1a26d)>>');
    //tabulka 1b
    stringBuilder.appendLine('    << /V (' + celacast($('#t1bR1S1').val()) + ')/T (t1b11)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1bR1S1').val(), 2) + ')/T (t1b11d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1bR2S1').val()) + ')/T (t1b12)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1bR2S1').val(), 2) + ')/T (t1b12d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1bR1S2').val()) + ')/T (t1b21)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1bR1S2').val(), 2) + ')/T (t1b21d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t1bR2S2').val()) + ')/T (t1b22)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t1bR2S2').val(), 2) + ')/T (t1b22d)>>');
    //riadky
    stringBuilder.appendLine('    << /V (' + celacast($('#t39').val()) + ')/T (39)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t39').val(), 2) + ')/T (39d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t40').val()) + ')/T (40)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t40').val(), 2) + ')/T (40d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t41').val()) + ')/T (41)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t41').val(), 2) + ')/T (41d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t42').val()) + ')/T (42)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t42').val(), 2) + ')/T (42d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t43').val()) + ')/T (43)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t43').val(), 2) + ')/T (43d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t44').val()) + ')/T (44)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t44').val(), 2) + ')/T (44d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t45').val()) + ')/T (45)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t45').val(), 2) + ')/T (45d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t46').val()) + ')/T (46)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t46').val(), 2) + ')/T (46d)>>');

    for (var i = 47; i <= 50; i++) {

        // pre 47, 48 , 49, 50
        stringBuilder.appendLine('          << /V (' + celacast($('#R2_' + i).val()) + ')/T (' + i + '-2)>>');
        stringBuilder.appendLine('          << /V (' + desatinnacast($('#R2_' + i).val(), 2) + ')/T (' + i + '-2d)>>');

        stringBuilder.appendLine('          << /V (' + celacast($('#R3_' + i).val()) + ')/T (' + i + '-3)>>');
        stringBuilder.appendLine('          << /V (' + desatinnacast($('#R3_' + i).val(), 2) + ')/T (' + i + '-3d)>>');

        stringBuilder.appendLine('          << /V (' + celacast($('#R4_' + i).val()) + ')/T (' + i + '-4)>>');
        stringBuilder.appendLine('          << /V (' + desatinnacast($('#R4_' + i).val(), 2) + ')/T (' + i + '-4d)>>');

        //pre 50a
        if (i === 50) {
            stringBuilder.appendLine('          << /V (' + celacast($('#R2_50a').val()) + ')/T (50a-2)>>');
            stringBuilder.appendLine('          << /V (' + desatinnacast($('#R2_50a').val(), 2) + ')/T (50a-2d)>>');

            stringBuilder.appendLine('          << /V (' + celacast($('#R4_50a').val()) + ')/T (50a-4)>>');
            stringBuilder.appendLine('          << /V (' + desatinnacast($('#R4_50a').val(), 2) + ')/T (50a-4d)>>');
        }
    }
    stringBuilder.appendLine('    << /V (' + celacast($('#t51').val()) + ')/T (51)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t51').val(), 2) + ')/T (51d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t52').val()) + ')/T (52)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t52').val(), 2) + ')/T (52d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t53').val()) + ')/T (53)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t53').val(), 2) + ')/T (53d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t54').val()) + ')/T (54)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t54').val(), 2) + ')/T (54d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t54a').val()) + ')/T (54a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t54a').val(), 2) + ')/T (54ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t55').val()) + ')/T (55)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t55').val(), 2) + ')/T (55d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t56').val()) + ')/T (56)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t56').val(), 2) + ')/T (56d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t57').val()) + ')/T (57)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t57').val(), 2) + ')/T (57d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t58').val()) + ')/T (58)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t58').val(), 2) + ')/T (58d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t59').val()) + ')/T (59)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t59').val(), 2) + ')/T (59d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t60').val()) + ')/T (60)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t60').val(), 2) + ')/T (60d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t61').val()) + ')/T (61)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t61').val(), 2) + ')/T (61d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t62').val()) + ')/T (62)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t62').val(), 2) + ')/T (62d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t63').val()) + ')/T (63)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t63').val(), 2) + ')/T (63d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t64').val()) + ')/T (64)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t64').val(), 2) + ')/T (64d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t65').val()) + ')/T (65)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t65').val(), 2) + ')/T (65d)>>');
    //VII oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R1S1').val()) + ')/T (t211)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R1S1').val(), 2) + ')/T (t211d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R2S1').val()) + ')/T (t212)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R2S1').val(), 2) + ')/T (t212d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R3S1').val()) + ')/T (t213)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R3S1').val(), 2) + ')/T (t213d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R4S1').val()) + ')/T (t214)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R4S1').val(), 2) + ')/T (t214d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R5S1').val()) + ')/T (t215)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R5S1').val(), 2) + ')/T (t215d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R6S1').val()) + ')/T (t216)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R6S1').val(), 2) + ')/T (t216d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R7S1').val()) + ')/T (t217)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R7S1').val(), 2) + ')/T (t217d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R8S1').val()) + ')/T (t218)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R8S1').val(), 2) + ')/T (t218d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R9S1').val()) + ')/T (t219)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R9S1').val(), 2) + ')/T (t219d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R10S1').val()) + ')/T (t21a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R10S1').val(), 2) + ')/T (t21ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R11S1').val()) + ')/T (t21b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R11S1').val(), 2) + ')/T (t21bd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R12S1').val()) + ')/T (t21c)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R12S1').val(), 2) + ')/T (t21cd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R1S2').val()) + ')/T (t221)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R1S2').val(), 2) + ')/T (t221d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R2S2').val()) + ')/T (t222)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R2S2').val(), 2) + ')/T (t222d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R3S2').val()) + ')/T (t223)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R3S2').val(), 2) + ')/T (t223d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R4S2').val()) + ')/T (t224)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R4S2').val(), 2) + ')/T (t224d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R5S2').val()) + ')/T (t225)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R5S2').val(), 2) + ')/T (t225d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R6S2').val()) + ')/T (t226)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R6S2').val(), 2) + ')/T (t226d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R7S2').val()) + ')/T (t227)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R7S2').val(), 2) + ')/T (t227d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R8S2').val()) + ')/T (t228)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R8S2').val(), 2) + ')/T (t228d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R9S2').val()) + ')/T (t229)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R9S2').val(), 2) + ')/T (t229d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R10S2').val()) + ')/T (t22a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R10S2').val(), 2) + ')/T (t22ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t2R11S2').val()) + ')/T (t22b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t2R11S2').val(), 2) + ')/T (t22bd)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#t66').val()) + ')/T (66)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t66').val(), 2) + ')/T (66d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t67').val()) + ')/T (67)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t67').val(), 2) + ')/T (67d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t68').val()) + ')/T (68)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t68').val(), 2) + ')/T (68d)>>');
    // VIII oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R1S1').val()) + ')/T (t311)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R1S1').val(), 2) + ')/T (t311d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R2S1').val()) + ')/T (t312)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R2S1').val(), 2) + ')/T (t312d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R3S1').val()) + ')/T (t313)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R3S1').val(), 2) + ')/T (t313d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R4S1').val()) + ')/T (t314)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R4S1').val(), 2) + ')/T (t314d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R5S1').val()) + ')/T (t315)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R5S1').val(), 2) + ')/T (t315d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R6S1').val()) + ')/T (t316)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R6S1').val(), 2) + ')/T (t316d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R7S1').val()) + ')/T (t317)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R7S1').val(), 2) + ')/T (t317d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R8S1').val()) + ')/T (t318)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R8S1').val(), 2) + ')/T (t318d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R9S1').val()) + ')/T (t319)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R9S1').val(), 2) + ')/T (t319d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R10S1').val()) + ')/T (t31a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R10S1').val(), 2) + ')/T (t31ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R11S1').val()) + ')/T (t31b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R11S1').val(), 2) + ')/T (t31bd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R12S1').val()) + ')/T (t31c)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R12S1').val(), 2) + ')/T (t31cd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R13S1').val()) + ')/T (t31d)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R13S1').val(), 2) + ')/T (t31dd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R14S1').val()) + ')/T (t31e)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R14S1').val(), 2) + ')/T (t31ed)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R15S1').val()) + ')/T (t31f)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R15S1').val(), 2) + ')/T (t31fd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R16S1').val()) + ')/T (t31g)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R16S1').val(), 2) + ')/T (t31gd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R17S1').val()) + ')/T (t31h)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R17S1').val(), 2) + ')/T (t31hd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R18S1').val()) + ')/T (t31i)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R18S1').val(), 2) + ')/T (t31id)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R19S1').val()) + ')/T (t31j)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R19S1').val(), 2) + ')/T (t31jd)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#t3R1S2').val()) + ')/T (t321)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R1S2').val(), 2) + ')/T (t321d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R2S2').val()) + ')/T (t322)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R2S2').val(), 2) + ')/T (t322d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R3S2').val()) + ')/T (t323)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R3S2').val(), 2) + ')/T (t323d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R4S2').val()) + ')/T (t324)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R4S2').val(), 2) + ')/T (t324d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R5S2').val()) + ')/T (t325)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R5S2').val(), 2) + ')/T (t325d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R6S2').val()) + ')/T (t326)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R6S2').val(), 2) + ')/T (t326d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R7S2').val()) + ')/T (t327)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R7S2').val(), 2) + ')/T (t327d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R8S2').val()) + ')/T (t328)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R8S2').val(), 2) + ')/T (t328d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R9S2').val()) + ')/T (t329)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R9S2').val(), 2) + ')/T (t329d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R10S2').val()) + ')/T (t32a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R10S2').val(), 2) + ')/T (t32ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R11S2').val()) + ')/T (t32b)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R11S2').val(), 2) + ')/T (t32bd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R12S2').val()) + ')/T (t32c)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R12S2').val(), 2) + ')/T (t32cd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R13S2').val()) + ')/T (t32d)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R13S2').val(), 2) + ')/T (t32dd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R14S2').val()) + ')/T (t32e)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R14S2').val(), 2) + ')/T (t32ed)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R15S2').val()) + ')/T (t32f)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R15S2').val(), 2) + ')/T (t32fd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R16S2').val()) + ')/T (t32g)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R16S2').val(), 2) + ')/T (t32gd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R17S2').val()) + ')/T (t32h)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R17S2').val(), 2) + ')/T (t32hd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t3R19S2').val()) + ')/T (t32j)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t3R19S2').val(), 2) + ')/T (t32jd)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#t69').val()) + ')/T (69)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t69').val(), 2) + ')/T (69d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t70').val()) + ')/T (70)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t70').val(), 2) + ')/T (70d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t71').val()) + ')/T (71)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t71').val(), 2) + ')/T (71d)>>');
    //IX. oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#t72').val()) + ')/T (72)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t72').val(), 2) + ')/T (72d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t73').val()) + ')/T (73)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t73').val(), 2) + ')/T (73d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t74').val()) + ')/T (74)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t74').val(), 2) + ')/T (74d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t75').val()) + ')/T (75)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t75').val(), 2) + ')/T (75d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t77').val()) + ')/T (77)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t77').val(), 2) + ')/T (77d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t78').val()) + ')/T (78)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t78').val(), 2) + ')/T (78d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t79').val()) + ')/T (79)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t79').val(), 2) + ')/T (79d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t80').val()) + ')/T (80)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t80').val(), 2) + ')/T (80d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t81').val()) + ')/T (81)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t81').val(), 2) + ')/T (81d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t82').val())) + ')/T (82z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t82').val()) + ')/T (82)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t82').val(), 2) + ')/T (82d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t83').val()) + ')/T (83)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t83').val(), 2) + ')/T (83d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t84').val()) + ')/T (84)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t84').val(), 2) + ')/T (84d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t85').val()) + ')/T (85)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t85').val(), 2) + ')/T (85d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t86').val()) + ')/T (86)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t86').val(), 2) + ')/T (86d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t87').val()) + ')/T (87)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t87').val(), 2) + ')/T (87d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t88').val()) + ')/T (88)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t88').val(), 2) + ')/T (88d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t89').val()) + ')/T (89)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t89').val(), 2) + ')/T (89d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t90').val()) + ')/T (90)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t90').val(), 2) + ')/T (90d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t91').val()) + ')/T (91)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t91').val(), 2) + ')/T (91d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t92').val()) + ')/T (92)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t92').val(), 2) + ')/T (92d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t93').val()) + ')/T (93)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t93').val(), 2) + ')/T (93d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t94').val()) + ')/T (94)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t94').val(), 2) + ')/T (94d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t95').val()) + ')/T (95)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t95').val(), 2) + ')/T (95d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t96').val()) + ')/T (96)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t96').val(), 2) + ')/T (96d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t97').val())) + ')/T (97z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t97').val()) + ')/T (97)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t97').val(), 2) + ')/T (97d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t98').val()) + ')/T (98)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t98').val(), 2) + ')/T (98d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t99').val()) + ')/T (99)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t99').val(), 2) + ')/T (99d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t100').val()) + ')/T (100)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t100').val(), 2) + ')/T (100d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t101').val()) + ')/T (101)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t101').val(), 2) + ')/T (101d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t102').val()) + ')/T (102)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t102').val(), 2) + ')/T (102d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t103').val()) + ')/T (103)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t103').val(), 2) + ')/T (103d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t104').val()) + ')/T (104)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t104').val(), 2) + ')/T (104d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t105').val()) + ')/T (105)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t105').val(), 2) + ')/T (105d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t106').val()) + ')/T (106)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t106').val(), 2) + ')/T (106d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t107').val()) + ')/T (107)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t107').val(), 2) + ')/T (107d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t108').val()) + ')/T (108)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t108').val(), 2) + ')/T (108d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t109').val()) + ')/T (109)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t109').val(), 2) + ')/T (109d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t110').val()) + ')/T (110)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t110').val(), 2) + ')/T (110d)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t111').val()) + ')/T (111)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t111').val(), 2) + ')/T (111d)>>');


    stringBuilder.appendLine('    << /V (' + celacast($('#t112').val()) + ')/T (112)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t112').val(), 2) + ')/T (112d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t113').val()) + ')/T (113)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t113').val(), 2) + ')/T (113d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t114').val()) + ')/T (114)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t114').val(), 2) + ')/T (114d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t115').val()) + ')/T (115)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t115').val(), 2) + ')/T (115d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t116').val()) + ')/T (116)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t116').val(), 2) + ')/T (116d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t116a').val()) + ')/T (116a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t116a').val(), 2) + ')/T (116ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t117').val()) + ')/T (117)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t117').val(), 2) + ')/T (117d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t118').val()) + ')/T (118)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t118').val(), 2) + ')/T (118d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t119').val()) + ')/T (119)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t119').val(), 2) + ')/T (119d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t120').val()) + ')/T (120)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t120').val(), 2) + ')/T (120d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t121').val()) + ')/T (121)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t121').val(), 2) + ')/T (121d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t122').val()) + ')/T (122)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t122').val(), 2) + ')/T (122d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t123').val()) + ')/T (123)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t123').val(), 2) + ')/T (123d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t124').val()) + ')/T (124)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t124').val(), 2) + ')/T (124d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t125').val()) + ')/T (125)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t125').val(), 2) + ')/T (125d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t126').val()) + ')/T (126)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t126').val(), 2) + ')/T (126d)>>');

    //X. oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#t127').val()) + ')/T (127)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t127').val(), 2) + ')/T (127d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t128').val()) + ')/T (128)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t128').val(), 2) + ')/T (128d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t129').val()) + ')/T (129)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t129').val(), 2) + ')/T (129d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t130').val()) + ')/T (130)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t130').val(), 2) + ')/T (130d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t131').val()) + ')/T (131)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t131').val(), 2) + ')/T (131d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t132').val()) + ')/T (132)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t132').val(), 2) + ')/T (132d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t133').val()) + ')/T (133)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t133').val(), 2) + ')/T (133d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t134').val()) + ')/T (134)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t134').val(), 2) + ')/T (134d)>>');

    //XI. oddiel
    stringBuilder.appendLine('    << /V (' + celacast($('#t135').val()) + ')/T (135)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t135').val(), 2) + ')/T (135d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t136').val()) + ')/T (136)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t136').val(), 2) + ')/T (136d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t137').val()) + ')/T (137)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t137').val(), 2) + ')/T (137d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t138').val())) + ')/T (138z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t138').val()) + ')/T (138)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t138').val(), 2) + ')/T (138d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t139').val())) + ')/T (139z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t139').val()) + ')/T (139)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t139').val(), 2) + ')/T (139d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t140').val())) + ')/T (140z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t140').val()) + ')/T (140)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t140').val(), 2) + ')/T (140d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t141').val()) + ')/T (141)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t141').val(), 2) + ')/T (141d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t142').val())) + ')/T (142z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t142').val()) + ')/T (142)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t142').val(), 2) + ')/T (142d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t143').val()) + ')/T (143)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t143').val(), 2) + ')/T (143d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(znamienko($('#t144').val())) + ')/T (144z)>>');
    stringBuilder.appendLine('    << /V (' + celacastabs($('#t144').val()) + ')/T (144)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t144').val(), 2) + ')/T (144d)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t145').val()) + ')/T (145)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t146').val()) + ')/T (146)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t146').val(), 2) + ')/T (146d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t146a').val()) + ')/T (146a)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t146a').val(), 2) + ')/T (146ad)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t147').val()) + ')/T (147)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t147').val(), 2) + ')/T (147d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#t148').val()) + ')/T (148)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#t148').val(), 2) + ')/T (148d)>>');
    stringBuilder.appendLine('    << /V (' + ($('#t149').is(':checked') ? 'X' : '') + ')/T (149)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t150').val()) + ')/T (150)>>');

    //XII. oddiel
    stringBuilder.appendLine('    << /V (' + ($('#cbNeuplatnujem').is(':checked') ? 'X' : '') + ')/T (neuplatnit)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbico152').val()) + ')/T (151a)>>');
    var row = divideRows(2, 'tbObchMeno152');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(row[0]) + ')/T (151b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(row[1]) + ')/T (151c)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbSplnam3Per').is(':checked') ? 'X' : '') + ')/T (splnam)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPodiel152').val()) + ')/T (152)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPodiel152').val(), 2) + ')/T (152d)>>');

    stringBuilder.appendLine('    << /V (' + ($('#chbsuhlas').is(':checked') ? 'X' : '') + ')/T (suhlasim)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbParagraf50aa').is(':checked') ? 'X' : '') + ')/T (neuplatnit-rodicia)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbRodneCislo153A_1').val()) + ')/T (153a-rc1)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbRodneCislo153A_2').val()) + ')/T (153a-rc2)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Priezvisko153A').val()) + ')/T (153a-priezvisko)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Meno153A').val()) + ')/T (153a-meno)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbRodneCislo153B_1').val()) + ')/T (153b-rc1)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbRodneCislo153B_2').val()) + ')/T (153b-rc2)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Priezvisko153B').val()) + ')/T (153b-priezvisko)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Meno153B').val()) + ')/T (153b-meno)>>');
    stringBuilder.appendLine('    << /V (' + ($('#chNahrStar').is(':checked') ? 'X' : '') + ')/T (zvereny)>>');

    //XIII oddiel
    stringBuilder.appendLine('    << /V (' + ($('#cbUvadza').is(':checked') ? 'X' : '') + ')/T (zaznam1)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13kod').val().substr(0, 3)) + ')/T (XIII1a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Par').val()) + ')/T (XIII1b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Ods').val()) + ')/T (XIII1c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Pism').val()) + ')/T (XIII1d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Prijmy').val()) + ')/T (XIII1p)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Prijmy').val(), 2) + ')/T (XIII1pd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Vydavky').val()) + ')/T (XIII1v)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Vydavky').val(), 2) + ')/T (XIII1vd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13zToho').val()) + ')/T (XIII1z)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13zToho').val(), 2) + ')/T (XIII1zd)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13kod_Repeating_1').val().substr(0, 3)) + ')/T (XIII2a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Par_Repeating_1').val()) + ')/T (XIII2b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Ods_Repeating_1').val()) + ')/T (XIII2c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Pism_Repeating_1').val()) + ')/T (XIII2d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Prijmy_Repeating_1').val()) + ')/T (XIII2p)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Prijmy_Repeating_1').val(), 2) + ')/T (XIII2pd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Vydavky_Repeating_1').val()) + ')/T (XIII2v)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Vydavky_Repeating_1').val(), 2) + ')/T (XIII2vd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13zToho_Repeating_1').val()) + ')/T (XIII2z)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13zToho_Repeating_1').val(), 2) + ')/T (XIII2zd)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13kod_Repeating_2').val().substr(0, 3)) + ')/T (XIII3a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Par_Repeating_2').val()) + ')/T (XIII3b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Ods_Repeating_2').val()) + ')/T (XIII3c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Pism_Repeating_2').val()) + ')/T (XIII3d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Prijmy_Repeating_2').val()) + ')/T (XIII3p)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Prijmy_Repeating_2').val(), 2) + ')/T (XIII3pd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Vydavky_Repeating_2').val()) + ')/T (XIII3v)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Vydavky_Repeating_2').val(), 2) + ')/T (XIII3vd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13zToho_Repeating_2').val()) + ')/T (XIII3z)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13zToho_Repeating_2').val(), 2) + ')/T (XIII3zd)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13kod_Repeating_3').val().substr(0, 3)) + ')/T (XIII4a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Par_Repeating_3').val()) + ')/T (XIII4b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Ods_Repeating_3').val()) + ')/T (XIII4c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Pism_Repeating_3').val()) + ')/T (XIII4d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Prijmy_Repeating_3').val()) + ')/T (XIII4p)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Prijmy_Repeating_3').val(), 2) + ')/T (XIII4pd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Vydavky_Repeating_3').val()) + ')/T (XIII4v)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Vydavky_Repeating_3').val(), 2) + ')/T (XIII4vd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13zToho_Repeating_3').val()) + ')/T (XIII4z)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13zToho_Repeating_3').val(), 2) + ')/T (XIII4zd)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13kod_Repeating_4').val().substr(0, 3)) + ')/T (XIII5a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Par_Repeating_4').val()) + ')/T (XIII5b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Ods_Repeating_4').val()) + ')/T (XIII5c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Pism_Repeating_4').val()) + ')/T (XIII5d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Prijmy_Repeating_4').val()) + ')/T (XIII5p)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Prijmy_Repeating_4').val(), 2) + ')/T (XIII5pd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Vydavky_Repeating_4').val()) + ')/T (XIII5v)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Vydavky_Repeating_4').val(), 2) + ')/T (XIII5vd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13zToho_Repeating_4').val()) + ')/T (XIII5z)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13zToho_Repeating_4').val(), 2) + ')/T (XIII5zd)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13kod_Repeating_5').val().substr(0, 3)) + ')/T (XIII6a)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Par_Repeating_5').val()) + ')/T (XIII6b)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Ods_Repeating_5').val()) + ')/T (XIII6c)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#odd13Pism_Repeating_5').val()) + ')/T (XIII6d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Prijmy_Repeating_5').val()) + ')/T (XIII6p)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Prijmy_Repeating_5').val(), 2) + ')/T (XIII6pd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13Vydavky_Repeating_5').val()) + ')/T (XIII6v)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13Vydavky_Repeating_5').val(), 2) + ')/T (XIII6vd)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#odd13zToho_Repeating_5').val()) + ')/T (XIII6z)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#odd13zToho_Repeating_5').val(), 2) + ')/T (XIII6zd)>>');

    stringBuilder.appendLine('    << /V (' + ($('#chbRekreacia').is(':checked') ? 'X' : '') + ')/T (uplatnujem)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#valRekreacia').val()) + ')/T (vyska)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#valRekreacia').val(), 2) + ')/T (vyskad)>>');

    stringBuilder.append('    << /V (');
    var polesekcii1 = $("[id^='layoutRow43368']");
    if (polesekcii1.length > 6) {
        stringBuilder.appendLine(prepisznakyFdf643('Ďalšie záznamy:'));
        for (var i = 6; i < polesekcii1.length; i++) {
            stringBuilder.appendLine(prepisznakyFdf643(
                'Kód štátu: ' + $('#odd13kod_Repeating_' + i).val().substr(0, 3) +
                '\t§ ' + $('#odd13Par_Repeating_' + i).val() + ' ods. ' + $('#odd13Ods_Repeating_' + i).val() + ' písm. ' + $('#odd13Pism_Repeating_' + i).val() +
                '\tPríjmy: ' + celacast($('#odd13Prijmy_Repeating_' + i).val()) + ',' + desatinnacast($('#odd13Prijmy_Repeating_' + i).val(), 2) +
                '\tVýdavky: ' + celacast($('#odd13Vydavky_Repeating_' + i).val()) + ',' + desatinnacast($('#odd13Vydavky_Repeating_' + i).val(), 2) +
                '\tz toho výdavky: ' + celacast($('#odd13zToho_Repeating_' + i).val()) + ',' + desatinnacast($('#odd13zToho_Repeating_' + i).val(), 2)));
        }
    }


    var polesekcii2 = $("[id^='layoutRow43486']");
    if (polesekcii2.length > 4) {
        stringBuilder.appendLine(prepisznakyFdf643((polesekcii1.length > 6 ? '\n' : '') + 'Ďalšie vyživované deti:'));
        for (var i = 4; i < polesekcii2.length; i++) {
            var line = prepisznakyFdf643('Priezvisko a meno: ' + $('#r33Priezvisko_1_Repeating_' + i).val() + ', Rodné číslo: ' + $('#r33RodCislo_2a_Repeating_' + i).val() + ' / ' +
                $('#r33RodCislo_2b_Repeating_' + i).val() + ', Mesiace: ' +
                ($('#cbM00_1_Repeating_' + i).is(':checked') ? '1 - 12, ' : '') +
                ($('#cbM01_1_Repeating_' + i).is(':checked') ? '1, ' : '') +
                ($('#cbM02_1_Repeating_' + i).is(':checked') ? '2, ' : '') +
                ($('#cbM03_1_Repeating_' + i).is(':checked') ? '3, ' : '') +
                ($('#cbM04_1_Repeating_' + i).is(':checked') ? '4, ' : '') +
                ($('#cbM05_1_Repeating_' + i).is(':checked') ? '5, ' : '') +
                ($('#cbM06_1_Repeating_' + i).is(':checked') ? '6, ' : '') +
                ($('#cbM07_1_Repeating_' + i).is(':checked') ? '7, ' : '') +
                ($('#cbM08_1_Repeating_' + i).is(':checked') ? '8, ' : '') +
                ($('#cbM09_1_Repeating_' + i).is(':checked') ? '9, ' : '') +
                ($('#cbM10_1_Repeating_' + i).is(':checked') ? '10, ' : '') +
                ($('#cbM11_1_Repeating_' + i).is(':checked') ? '11, ' : '') +
                ($('#cbM12_1_Repeating_' + i).is(':checked') ? '12' : ''));
            line = line.replace(/\s+$/g, '');
            stringBuilder.appendLine(line[line.length - 1] == ',' ? line.substring(0, line.length - 1) : line);
        }
    }

    if (polesekcii2.length > 4 || polesekcii1.length > 6)
        stringBuilder.appendLine('\r' + prepisznakyFdf643($('#taZaznamy').val()) + ')/T (zaznam2)>>');
    else
        stringBuilder.appendLine(prepisznakyFdf643($('#taZaznamy').val()) + ')/T (zaznam2)>>');

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t154').val()) + ')/T (154)>>');


    if (!!$('#dtpDatumSpravneUplne').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumSpravneUplne').val().split(".")[0]) + ')/T (XIIIdatum1)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (XIIIdatum1)>>');
    }
    if (!!$('#dtpDatumSpravneUplne').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumSpravneUplne').val().split(".")[1]) + ')/T (XIIIdatum2)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (XIIIdatum2)>>');
    }
    if (!!$('#dtpDatumSpravneUplne').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumSpravneUplne').val().split(".")[2].substr(2, 2)) + ')/T (XIIIdatum3)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (XIIIdatum3)>>');
    }

    //XIV oddiel
    stringBuilder.appendLine('    << /V (' + ($('#cbVyplatit').is(':checked') ? 'X' : '') + ')/T (XIVa)>>');
    stringBuilder.appendLine('    << /V (' + ($('#chBonus').is(':checked') ? 'X' : '') + ')/T (XIVb)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbVratenie').is(':checked') ? 'X' : '') + ')/T (XIVc)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbPoukazkaDB').is(':checked') ? 'X' : '') + ')/T (XIVd)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbUcetDB').is(':checked') ? 'X' : '') + ')/T (XIVe)>>');
    stringBuilder.appendLine('    << /V (' + ($('#cbUcetZah').is(':checked') ? 'X' : '') + ')/T (XIVf)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbIBAN').val()) + ')/T (XIVg)>>');

    if (!!$('#dtpDatumDB').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumDB').val().split(".")[0]) + ')/T (XIVdatum1)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (XIVdatum1)>>');
    }
    if (!!$('#dtpDatumDB').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumDB').val().split(".")[1]) + ')/T (XIVdatum2)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (XIVdatum2)>>');
    }
    if (!!$('#dtpDatumDB').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumDB').val().split(".")[2].substr(2, 2)) + ')/T (XIVdatum3)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (XIVdatum3)>>');
    }

    var lr = $("[id^='layoutRow43502']");
    var pocetFdfStran = lr.length;
    var lrAkt = $("#layoutRow43502");
    var isProjectEmpty = emptyProject(lrAkt);

    if (isProjectEmpty)
        stringBuilder.appendLine('    << /V (0)/T (PocetProjektov)>>');
    else
        stringBuilder.appendLine('    << /V (' + pocetFdfStran + ')/T (PocetProjektov)>>');

    // Priloha 1

    if (isProjectEmpty)
        stringBuilder.appendLine('    << /V (0)/T (0.ProjektCislo)>>');
    else
        stringBuilder.appendLine('    << /V (1)/T (0.ProjektCislo)>>');



    var datumVal = lrAkt.find("[id='DatumProjektu']");
    vratFDFDatum(datumVal, "0.da", "0.db", "0.dc", stringBuilder);

    var datumVal = lrAkt.find("[id='Pri1r1DatumOd']");
    vratFDFDatum(datumVal, "0.t11a", "0.t11b", "0.t11c", stringBuilder);

    var datumVal = lrAkt.find("[id='Pri1r1DatumDo']");
    vratFDFDatum(datumVal, "0.t11d", "0.t11e", "0.t11f", stringBuilder);

    var pole1 = lrAkt.find("[id='Pri1r1Vyska']").val();
    var pole2 = lrAkt.find("[id='Pri1r1Odp']").val();

    stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (0.t21)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (0.t21d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (0.t31)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (0.t31d)>> ');

    var datumVal = lrAkt.find("[id='Pri1r2DatumOd']");
    vratFDFDatum(datumVal, "0.t12a", "0.t12b", "0.t12c", stringBuilder);

    var datumVal = lrAkt.find("[id='Pri1r2DatumDo']");
    vratFDFDatum(datumVal, "0.t12d", "0.t12e", "0.t12f", stringBuilder);

    var pole1 = lrAkt.find("[id='Pri1r2Vyska']").val();
    var pole2 = lrAkt.find("[id='Pri1r2Odp']").val();

    stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (0.t22)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (0.t22d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (0.t32)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (0.t32d)>> ');

    var datumVal = lrAkt.find("[id='Pri1r3DatumOd']");
    vratFDFDatum(datumVal, "0.t13a", "0.t13b", "0.t13c", stringBuilder);

    var datumVal = lrAkt.find("[id='Pri1r3DatumDo']");
    vratFDFDatum(datumVal, "0.t13d", "0.t13e", "0.t13f", stringBuilder);

    var pole1 = lrAkt.find("[id='Pri1r3Vyska']").val();
    var pole2 = lrAkt.find("[id='Pri1r3Odp']").val();

    stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (0.t23)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (0.t23d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (0.t33)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (0.t33d)>> ');

    var datumVal = lrAkt.find("[id='Pri1r4DatumOd']");
    vratFDFDatum(datumVal, "0.t14a", "0.t14b", "0.t14c", stringBuilder);

    var datumVal = lrAkt.find("[id='Pri1r4DatumDo']");
    vratFDFDatum(datumVal, "0.t14d", "0.t14e", "0.t14f", stringBuilder);

    var pole1 = lrAkt.find("[id='Pri1r4Vyska']").val();
    var pole2 = lrAkt.find("[id='Pri1r4Odp']").val();

    stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (0.t24)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (0.t24d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (0.t34)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (0.t34d)>> ');

    var datumVal = lrAkt.find("[id='Pri1r5DatumOd']");
    vratFDFDatum(datumVal, "0.t15a", "0.t15b", "0.t15c", stringBuilder);

    var datumVal = lrAkt.find("[id='Pri1r5DatumDo']");
    vratFDFDatum(datumVal, "0.t15d", "0.t15e", "0.t15f", stringBuilder);

    var pole1 = lrAkt.find("[id='Pri1r5Vyska']").val();
    var pole2 = lrAkt.find("[id='Pri1r5Odp']").val();

    stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (0.t25)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (0.t25d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (0.t35)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (0.t35d)>> ');

    var pole6 = lrAkt.find("[id='Pri1r6']").val();
    stringBuilder.appendLine('      << /V (' + celacast(pole6) + ')/T (0.t36)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole6, 2) + ')/T (0.t36d)>> ');

    stringBuilder.appendLine('      << /V (' + prepisznakyFdf643(lrAkt.find("[id^='CieleProjektu']").val()) + ')/T (0.ciele)>> ');

    var pole7 = lrAkt.find("[id='Pri1r7']").val();
    var pole8 = lrAkt.find("[id='Pri1r8']").val();
    var pole9 = lrAkt.find("[id='Pri1r9']").val();
    stringBuilder.appendLine('      << /V (' + celacast(pole7) + ')/T (0.t37)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole7, 2) + ')/T (0.t37d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole8) + ')/T (0.t38)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole8, 2) + ')/T (0.t38d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast(pole9) + ')/T (0.t39)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast(pole9, 2) + ')/T (0.t39d)>> ');

    //Priloha 1b
    stringBuilder.appendLine('    << /T (0)/Kids');
    stringBuilder.appendLine('        [');

    for (var z = 1; z <= 10; z++) {
        if (z == 10) {
            stringBuilder.appendLine('    << /T (a)/Kids');
        } else {
            stringBuilder.appendLine('    << /T (' + z + ')/Kids');
        }

        stringBuilder.appendLine('        [');

        if (!!$('#Pri1br' + z + 'DatumOd').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1br' + z + 'DatumOd').val().split(".")[0]) + ')/T (1a)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (1a)>>');
        }
        if (!!$('#Pri1br' + z + 'DatumOd').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1br' + z + 'DatumOd').val().split(".")[1]) + ')/T (1b)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (1b)>>');
        }
        if (!!$('#Pri1br' + z + 'DatumOd').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1br' + z + 'DatumOd').val().split(".")[2].substr(2, 2)) + ')/T (1c)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (1c)>>');
        }

        if (!!$('#Pri1br' + z + 'DatumDo').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1br' + z + 'DatumDo').val().split(".")[0]) + ')/T (1d)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (1d)>>');
        }
        if (!!$('#Pri1br' + z + 'DatumDo').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1br' + z + 'DatumDo').val().split(".")[1]) + ')/T (1e)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (1e)>>');
        }
        if (!!$('#Pri1br' + z + 'DatumDo').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1br' + z + 'DatumDo').val().split(".")[2].substr(2, 2)) + ')/T (1f)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (1f)>>');
        }

        stringBuilder.appendLine('      << /V (' + celacast($('#Pri1br' + z + 'Stlpec2').val()) + ')/T (2)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1br' + z + 'Stlpec2').val(), 2) + ')/T (2d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast($('#Pri1br' + z + 'Stlpec3').val()) + ')/T (3)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1br' + z + 'Stlpec3').val(), 2) + ')/T (3d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast($('#Pri1br' + z + 'Stlpec4').val()) + ')/T (4)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1br' + z + 'Stlpec4').val(), 2) + ')/T (4d)>> ');

        stringBuilder.appendLine('    ]>>');
    }

    stringBuilder.appendLine('    << /T (b)/Kids');
    stringBuilder.appendLine('        [');
    stringBuilder.appendLine('      << /V (' + celacast($('#Pri1br11Spolu').val()) + ')/T (4)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1br11Spolu').val(), 2) + ')/T (4d)>> ');
    stringBuilder.appendLine('    ]>>');

    stringBuilder.appendLine('    << /T (c)/Kids');
    stringBuilder.appendLine('        [');
    stringBuilder.appendLine('      << /V (' + celacast($('#Pri1br12Plan').val()) + ')/T (4)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1br12Plan').val(), 2) + ')/T (4d)>> ');
    stringBuilder.appendLine('    ]>>');



    stringBuilder.appendLine('    ]>>');

    //Priloha 1c
    for (var i = 1; i <= 5; i++) {
        Pri1cr1DatumOd
        if (!!$('#Pri1cr' + i + 'DatumOd').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1cr' + i + 'DatumOd').val().split(".")[0]) + ')/T (ps' + i + '1a)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (ps' + i + '1a)>>');
        }
        if (!!$('#Pri1cr' + i + 'DatumOd').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1cr' + i + 'DatumOd').val().split(".")[1]) + ')/T (ps' + i + '1b)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (ps' + i + '1b)>>');
        }
        if (!!$('#Pri1cr' + i + 'DatumOd').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1cr' + i + 'DatumOd').val().split(".")[2].substr(2, 2)) + ')/T (ps' + i + '1c)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (ps' + i + '1c)>>');
        }
        if (!!$('#Pri1cr' + i + 'DatumDo').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1cr' + i + 'DatumDo').val().split(".")[0]) + ')/T (ps' + i + '1d)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (ps' + i + '1d)>>');
        }
        if (!!$('#Pri1cr' + i + 'DatumDo').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1cr' + i + 'DatumDo').val().split(".")[1]) + ')/T (ps' + i + '1e)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (ps' + i + '1e)>>');
        }
        if (!!$('#Pri1cr' + i + 'DatumDo').val()) {
            stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#Pri1cr' + i + 'DatumDo').val().split(".")[2].substr(2, 2)) + ')/T (ps' + i + '1f)>>');
        } else {
            stringBuilder.appendLine('    << /V ()/T (ps' + i + '1f)>>');
        }

        stringBuilder.appendLine('        << /V (' + celacast($('#Pri1cr' + i + 'Stlpec2').val()) + ')/T (ps' + i + '2)>>    ');
        stringBuilder.appendLine('        << /V (' + desatinnacast($('#Pri1cr' + i + 'Stlpec2').val(), 2) + ')/T (ps' + i + '2d)>>    ');
        stringBuilder.appendLine('        << /V (' + celacast($('#Pri1cr' + i + 'Stlpec3').val()) + ')/T (ps' + i + '3)>>    ');
        stringBuilder.appendLine('        << /V (' + desatinnacast($('#Pri1cr' + i + 'Stlpec3').val(), 2) + ')/T (ps' + i + '3d)>>    ');
    }
    stringBuilder.appendLine('      << /V (' + celacast($('#Pri1cr6Stlpec3').val()) + ')/T (ps63)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1cr6Stlpec3').val(), 2) + ')/T (ps63d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast($('#Pri1cr7Stlpec3').val()) + ')/T (ps73)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1cr7Stlpec3').val(), 2) + ')/T (ps73d)>> ');
    stringBuilder.appendLine('      << /V (' + celacast($('#Pri1cr8Stlpec3').val()) + ')/T (ps83)>> ');
    stringBuilder.appendLine('      << /V (' + desatinnacast($('#Pri1cr8Stlpec3').val(), 2) + ')/T (ps83d)>> ');


    // Priloha 2
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_01').val()) + ')/T (ozd011)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_01').val(), 2) + ')/T (ozd011d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_02').val()) + ')/T (ozd021)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_02').val(), 2) + ')/T (ozd021d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_03').val()) + ')/T (ozd031)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_03').val(), 2) + ')/T (ozd031d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_04').val()) + ')/T (ozd041)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_04').val(), 2) + ')/T (ozd041d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_05').val()) + ')/T (ozd051)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_05').val(), 2) + ')/T (ozd051d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_06').val()) + ')/T (ozd061)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_06').val(), 2) + ')/T (ozd061d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S2_04').val()) + ')/T (ozd042)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S2_04').val(), 2) + ')/T (ozd042d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S2_05').val()) + ')/T (ozd052)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S2_05').val(), 2) + ')/T (ozd052d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S2_06').val()) + ')/T (ozd062)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S2_06').val(), 2) + ')/T (ozd062d)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_07').val()) + ')/T (ozd07)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_07').val(), 2) + ')/T (ozd07d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_08').val()) + ')/T (ozd08)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_09').val()) + ')/T (ozd09)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_09').val(), 2) + ')/T (ozd09d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_10').val()) + ')/T (ozd10)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_10').val(), 2) + ')/T (ozd10d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_11').val()) + ')/T (ozd11)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_11').val(), 2) + ')/T (ozd11d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_12').val()) + ')/T (ozd12)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_12').val(), 2) + ')/T (ozd12d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_13').val()) + ')/T (ozd13)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_13').val(), 2) + ')/T (ozd13d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_14').val()) + ')/T (ozd14)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_14').val(), 2) + ')/T (ozd14d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_15').val()) + ')/T (ozd15)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_15').val(), 2) + ')/T (ozd15d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_16').val()) + ')/T (ozd16)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_16').val(), 2) + ')/T (ozd16d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_17').val()) + ')/T (ozd17)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_17').val(), 2) + ')/T (ozd17d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_18').val()) + ')/T (ozd18)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_18').val(), 2) + ')/T (ozd18d)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_19').val()) + ')/T (ozd191)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_19').val(), 2) + ')/T (ozd191d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_20').val()) + ')/T (ozd201)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_20').val(), 2) + ')/T (ozd201d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_21').val()) + ')/T (ozd211)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_21').val(), 2) + ')/T (ozd211d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_22').val()) + ')/T (ozd221)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_22').val(), 2) + ')/T (ozd221d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_23').val()) + ')/T (ozd231)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_23').val(), 2) + ')/T (ozd231d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S1_24').val()) + ')/T (ozd241)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S1_24').val(), 2) + ')/T (ozd241d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S2_22').val()) + ')/T (ozd222)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S2_22').val(), 2) + ')/T (ozd222d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S2_23').val()) + ')/T (ozd232)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S2_23').val(), 2) + ')/T (ozd232d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2S2_24').val()) + ')/T (ozd242)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2S2_24').val(), 2) + ')/T (ozd242d)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_25').val()) + ')/T (ozd25)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_25').val(), 2) + ')/T (ozd25d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_27').val()) + ')/T (ozd27)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_27').val(), 2) + ')/T (ozd27d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr2_28').val()) + ')/T (ozd28)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr2_28').val(), 2) + ')/T (ozd28d)>>');

    // Priloha 3

    for (var i = 1; i <= 14; i++) {
        var riadokPr3 = i < 10 ? '0' + i : i;
        var hodnotaPr3 = $('#tbPr3_' + riadokPr3).val();
        stringBuilder.appendLine('    << /V (' + celacast(hodnotaPr3) + ')/T (vozd' + riadokPr3 + ')>>');
        if (i != 4) {
            stringBuilder.appendLine('    << /V (' + desatinnacast(hodnotaPr3, 2) + ')/T (vozd' + riadokPr3 + 'd)>>');
        }
    }

    // Priloha 4
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4S1').val()) + ')/T (szp01-1)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4S1').val(), 2) + ')/T (szp01-1d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4S2').val()) + ')/T (szp01-2)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4S2').val(), 2) + ')/T (szp01-2d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_02').val()) + ')/T (szp02)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_02').val(), 2) + ')/T (szp02d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_03').val()) + ')/T (szp03)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_03').val(), 2) + ')/T (szp03d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_04').val()) + ')/T (szp04)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_04').val(), 2) + ')/T (szp04d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_05').val()) + ')/T (szp05)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_05').val(), 2) + ')/T (szp05d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_06').val()) + ')/T (szp06)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_06').val(), 2) + ')/T (szp06d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_07').val()) + ')/T (szp07)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_07').val(), 2) + ')/T (szp07d)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_08').val()) + ')/T (szp08)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_08').val(), 2) + ')/T (szp08d)>>');

    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_09').val()) + ')/T (szp09)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_09').val(), 2) + ')/T (szp09d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_10').val()) + ')/T (szp10)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_10').val(), 2) + ')/T (szp10d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_11').val()) + ')/T (szp11)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_11').val(), 2) + ')/T (szp11d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_12').val()) + ')/T (szp12)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_12').val(), 2) + ')/T (szp12d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_13').val()) + ')/T (szp13)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_13').val(), 2) + ')/T (szp13d)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_14').val()) + ')/T (szp14)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_14').val(), 2) + ')/T (szp14d)>>');
    stringBuilder.appendLine('    << /V (' + ($('#chPriPrijmoch').is(':checked') ? 'X' : '') + ')/T (szppu)>>');
    stringBuilder.appendLine('    << /V (' + celacast($('#tbPr4_15').val()) + ')/T (szp15)>>');
    stringBuilder.appendLine('    << /V (' + desatinnacast($('#tbPr4_15').val(), 2) + ')/T (szp15d)>>');


    if (!!$('#dtpDatumSoc').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumSoc').val().split(".")[0]) + ')/T (szpdatum1)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (szpdatum1)>>');
    }
    if (!!$('#dtpDatumSoc').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumSoc').val().split(".")[1]) + ')/T (szpdatum2)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (szpdatum2)>>');
    }
    if (!!$('#dtpDatumSoc').val()) {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#dtpDatumSoc').val().split(".")[2].substr(2, 2)) + ')/T (szpdatum3)>>');
    } else {
        stringBuilder.appendLine('    << /V ()/T (szpdatum3)>>');
    }

    appendSportFdf(stringBuilder, $('#layoutRow43595'));

    stringBuilder.appendLine(' ]');
    stringBuilder.appendLine(' /F (form.643.DPFOB-26-print-save.pdf)');
    stringBuilder.appendLine(' /ID [ <f09672f5777c7363de522b1b240fe891><e243d0a3dc18e99c15162168ae4276d6>]');
    stringBuilder.appendLine(' >>');
    stringBuilder.appendLine('>>');
    stringBuilder.appendLine('endobj');
    stringBuilder.appendLine('trailer');
    stringBuilder.appendLine('<< /Root 1 0 R >>');
    stringBuilder.appendLine('%%EOF');
    return stringBuilder.string();
}

function createpotvrdenie() {
    isFdfUpper = false;
    stringBuilder = new $.StringBuilder();
    stringBuilder.appendLine('%FDF-1.2');
    stringBuilder.appendLine('%âăĎÓ');
    stringBuilder.appendLine('1 0 obj');
    stringBuilder.appendLine('<< /FDF');
    stringBuilder.appendLine('<< /Fields');
    stringBuilder.appendLine('[');
    stringBuilder.appendLine('    << /V(' + prepisznakyFdf643('Tlačivo vytlačené z Portálu FS') + ')/T (print)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbRok').val()) + ')/T (rok)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPriezvisko4').val()) + ')/T (Priezvisko)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbMeno5').val()) + ')/T (Meno)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#cmbDic1').val()) + ')/T (DIC)>>');

    if ($('#tbUlica7').val() != '' || $('#tbCisloDomu8').val() != '' || $('#tbPSC9').val() != '' || $('#tbObec10').val() != '' || $('#tbStat11').val() != '') {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbUlica7').val() + ' ' + $('#tbCisloDomu8').val()) + ')/T (Ulica)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPSC9').val()) + ')/T (PSC)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbObec10').val()) + ')/T (Obec)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbStat11').val()) + ')/T (Stat)>>');
    }
    else {
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbUlica14').val() + ' ' + $('#tbCisloDomu15').val()) + ')/T (Ulica)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPSC16').val()) + ')/T (PSC)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbObec17').val()) + ')/T (Obec)>>');
        stringBuilder.appendLine('    << /V (' + prepisznakyFdf643('SK') + ')/T (Stat)>>');
    }

    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t68').val()) + ')/T (r68)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t80').val()) + ')/T (r80)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t94').val()) + ')/T (r94)>>');
    var sucet = Number($('#tbPr2_07').val()) + Number($('#tbPr2_25').val());
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643(sucet ? sucet.toFixed(2) : sucet) + ')/T (r07)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#tbPr3_03').val()) + ')/T (r03)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t116').val()) + ')/T (r116)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t135').val()) + ')/T (r135)>>');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643($('#t136').val()) + ')/T (r136)>>');
    stringBuilder.appendLine(' ]');
    stringBuilder.appendLine(' /F (form.643.DPFOB-26-potvrdenie-print-save.pdf)');
    stringBuilder.appendLine(' /ID [ <b310ccfdb26d1b632b562cd598a3cb97><50178e60984b848bcecd3e9e265bf14a>]');
    stringBuilder.appendLine(' >>');
    stringBuilder.appendLine('>>');
    stringBuilder.appendLine('endobj');
    stringBuilder.appendLine('trailer');
    stringBuilder.appendLine('<< /Root 1 0 R >>');
    stringBuilder.appendLine('%%EOF');
    return stringBuilder.string();
}

function createopakovaneNfdf(davka, zaciatoksekcii, koniecsekcii, pocetsekciinastranu, pocetmaxstran) {
    isFdfUpper = true;
    stringBuilder = new $.StringBuilder();
    stringBuilder.appendLine('%FDF-1.2');
    stringBuilder.appendLine('%âăĎÓ');
    stringBuilder.appendLine('1 0 obj');
    stringBuilder.appendLine('<< /FDF');
    stringBuilder.appendLine('  << /Fields');
    stringBuilder.appendLine('    [');
    stringBuilder.appendLine('    << /V(' + prepisznakyFdf643('Tlačivo vytlačené z Portálu FS', false) + ')/T (print)>>');

    var lr = $("[id^='layoutRow43502_']");
    var pocetFdfStran = lr.length + 1;
    var boolJePlne = false;

    if (pocetFdfStran == 1 && davka == 1) {
        var pomSekciaNaKOntrolu = $("[id='layoutRow43502_Repeating_1']");
        var arrayPoli = new Array();

        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r1DatumOd']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r1DatumDo']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r1Vyska']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r1Odp']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r2DatumOd']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r2DatumDo']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r2Vyska']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r2Odp']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r3DatumOd']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r3DatumDo']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r3Vyska']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r3Odp']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r4DatumOd']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r4DatumDo']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r4Vyska']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r4Odp']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r5DatumOd']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r5DatumDo']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r5Vyska']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r5Odp']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r6']").val());
        arrayPoli.push(pomSekciaNaKOntrolu.find("[id^='Pri1r6']").val());

        for (var uh = 0; uh < arrayPoli.length; uh++) {
            if (arrayPoli[uh] != "") {
                boolJePlne = true;
                break;
            }
        }
    }
    else {
        boolJePlne = true;
    }
    stringBuilder.appendLine('      << /V (' + prepisznakyFdf643($("#cmbDic1").val()) + ')/T (dic)>> ');

    if (boolJePlne) {
        stringBuilder.appendLine('      << /V (' + pocetFdfStran + ')/T (PocetProjektov)>> ');
    }
    else {
        stringBuilder.appendLine('      << /V ()/T (PocetProjektov)>> ');
    }

    stringBuilder.appendLine('      << /V (1)/T (akt)>>');
    stringBuilder.appendLine('      << /V (' + ((koniecsekcii - zaciatoksekcii) + 1) + ')/T (pocet)>>');

    for (var h = zaciatoksekcii; h < zaciatoksekcii + pocetmaxstran; h++) {
        stringBuilder.appendLine('      << /T (' + (h - zaciatoksekcii + 1) + ')/Kids');
        stringBuilder.appendLine('        [');

        var lrAkt = h <= koniecsekcii ? lr.eq(h - 1) : $();

        if (boolJePlne) {
            stringBuilder.appendLine('      << /V (' + (lrAkt.find("[id^='ProjektCislo']").val() || '') + ')/T (ProjektCislo)>>');
        }
        else {
            stringBuilder.appendLine('      << /V ()/T (ProjektCislo)>>');
        }

        var datumVal = lrAkt.find("[id^='DatumProjektu']");
        vratFDFDatum(datumVal, "da", "db", "dc", stringBuilder);

        var datumVal = lrAkt.find("[id^='Pri1r1DatumOd']");
        vratFDFDatum(datumVal, "t11a", "t11b", "t11c", stringBuilder);
        var datumVal = lrAkt.find("[id^='Pri1r1DatumDo']");
        vratFDFDatum(datumVal, "t11d", "t11e", "t11f", stringBuilder);
        var pole1 = lrAkt.find("[id^='Pri1r1Vyska']").val();
        var pole2 = lrAkt.find("[id^='Pri1r1Odp']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (t21)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (t21d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (t31)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (t31d)>> ');

        var datumVal = lrAkt.find("[id^='Pri1r2DatumOd']");
        vratFDFDatum(datumVal, "t12a", "t12b", "t12c", stringBuilder);
        var datumVal = lrAkt.find("[id^='Pri1r2DatumDo']");
        vratFDFDatum(datumVal, "t12d", "t12e", "t12f", stringBuilder);
        var pole1 = lrAkt.find("[id^='Pri1r2Vyska']").val();
        var pole2 = lrAkt.find("[id^='Pri1r2Odp']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (t22)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (t22d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (t32)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (t32d)>> ');

        var datumVal = lrAkt.find("[id^='Pri1r3DatumOd']");
        vratFDFDatum(datumVal, "t13a", "t13b", "t13c", stringBuilder);
        var datumVal = lrAkt.find("[id^='Pri1r3DatumDo']");
        vratFDFDatum(datumVal, "t13d", "t13e", "t13f", stringBuilder);
        var pole1 = lrAkt.find("[id^='Pri1r3Vyska']").val();
        var pole2 = lrAkt.find("[id^='Pri1r3Odp']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (t23)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (t23d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (t33)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (t33d)>> ');

        var datumVal = lrAkt.find("[id^='Pri1r4DatumOd']");
        vratFDFDatum(datumVal, "t14a", "t14b", "t14c", stringBuilder);
        var datumVal = lrAkt.find("[id^='Pri1r4DatumDo']");
        vratFDFDatum(datumVal, "t14d", "t14e", "t14f", stringBuilder);
        var pole1 = lrAkt.find("[id^='Pri1r4Vyska']").val();
        var pole2 = lrAkt.find("[id^='Pri1r4Odp']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (t24)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (t24d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (t34)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (t34d)>> ');

        var datumVal = lrAkt.find("[id^='Pri1r5DatumOd']");
        vratFDFDatum(datumVal, "t15a", "t15b", "t15c", stringBuilder);
        var datumVal = lrAkt.find("[id^='Pri1r5DatumDo']");
        vratFDFDatum(datumVal, "t15d", "t15e", "t15f", stringBuilder);
        var pole1 = lrAkt.find("[id^='Pri1r5Vyska']").val();
        var pole2 = lrAkt.find("[id^='Pri1r5Odp']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (t25)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (t25d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole2) + ')/T (t35)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole2, 2) + ')/T (t35d)>> ');

        var pole1 = lrAkt.find("[id^='Pri1r6']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole1) + ')/T (t36)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole1, 2) + ')/T (t36d)>> ');

        stringBuilder.appendLine('      << /V (' + prepisznakyFdf643(lrAkt.find("[id^='CieleProjektu']").val() || '') + ')/T (ciele)>> ');

        var pole7 = lrAkt.find("[id^='Pri1r7']").val();
        var pole8 = lrAkt.find("[id^='Pri1r8']").val();
        var pole9 = lrAkt.find("[id^='Pri1r9']").val();
        stringBuilder.appendLine('      << /V (' + celacast(pole7) + ')/T (t37)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole7, 2) + ')/T (t37d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole8) + ')/T (t38)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole8, 2) + ')/T (t38d)>> ');
        stringBuilder.appendLine('      << /V (' + celacast(pole9) + ')/T (t39)>> ');
        stringBuilder.appendLine('      << /V (' + desatinnacast(pole9, 2) + ')/T (t39d)>> ');
        stringBuilder.appendLine('        ]>>');
    }

    stringBuilder.appendLine('    ]');
    stringBuilder.appendLine('    /F (form.643.DPFOB-26-priloha10-print-save.pdf)');
    stringBuilder.appendLine('    /ID [ <ddc3355b1fd2420733ea3739a242e02a><25cb8633995744a5a35366d96be3d877>]');
    stringBuilder.appendLine('  >> ');
    stringBuilder.appendLine('>> ');
    stringBuilder.appendLine('endobj');
    stringBuilder.appendLine('trailer');
    stringBuilder.appendLine('<< /Root 1 0 R >>');
    stringBuilder.appendLine('%%EOF');
    var sdfs = stringBuilder.string();
    return stringBuilder.string();
}

function createSportNfdf() {
    var fdfObsah = new Array();
    var pocetvsetkychsekcii = $("[id^='layoutRow43595_Repeating_']").length;
    var pocetmaxstran = 10;
    var davka = 0;
    for (var t = 1; t <= pocetvsetkychsekcii; t += pocetmaxstran) {
        davka++;
        var r = Math.min(pocetvsetkychsekcii, t + pocetmaxstran - 1);
        fdfObsah[davka - 1] = createopakovaneNfdfSport(t, r);
    }
    return fdfObsah;
}

function createopakovaneNfdfSport(zaciatoksekcii, koniecsekcii) {
    isFdfUpper = true;
    stringBuilder = new $.StringBuilder();
    stringBuilder.appendLine('%FDF-1.2');
    stringBuilder.appendLine('%âăĎÓ');
    stringBuilder.appendLine('1 0 obj');
    stringBuilder.appendLine('<< /FDF');
    stringBuilder.appendLine('  << /Fields');
    stringBuilder.appendLine('    [');
    stringBuilder.appendLine('    << /V (' + prepisznakyFdf643('Tlačivo vytlačené z Portálu FS', false) + ')/T (print)>>');
    stringBuilder.appendLine('      << /V (' + prepisznakyFdf643($('#cmbDic1').val()) + ')/T (dic)>>');
    stringBuilder.appendLine('      << /V (1)/T (akt)>>');
    stringBuilder.appendLine('      << /V (' + ((koniecsekcii - zaciatoksekcii) + 1) + ')/T (pocet)>>');

    var lr = $("[id^='layoutRow43595_Repeating_']");
    for (var h = zaciatoksekcii; h < zaciatoksekcii + 10; h++) {
        stringBuilder.appendLine('      << /T (' + (h - zaciatoksekcii + 1) + ')/Kids');
        stringBuilder.appendLine('        [');
        appendSportFdf(stringBuilder, h <= koniecsekcii ? lr.eq(h - 1) : $());
        stringBuilder.appendLine('        ]>>');
    }

    stringBuilder.appendLine('    ]');
    stringBuilder.appendLine('    /F (form.643.DPFOB-26-priloha2-10-print-save.pdf)');
    stringBuilder.appendLine('  >>');
    stringBuilder.appendLine('>>');
    stringBuilder.appendLine('endobj');
    stringBuilder.appendLine('trailer');
    stringBuilder.appendLine('<< /Root 1 0 R >>');
    stringBuilder.appendLine('%%EOF');
    return stringBuilder.string();
}

function appendSportFdf(sB, lrOrg) {
    vratFDFDatum(lrOrg.find("[id^='DatumPril1c']"), 'so-den', 'so-mesiac', 'so-rok', sB);
    sB.appendLine('    << /V (' + prepisznakyFdf643(lrOrg.find("[id^='tbicoPril1c']").val() || '') + ')/T (so-ico)>>');
    var idNazov = lrOrg.find("[id^='tbNazovPril1c']").attr('id');
    var nazov = !!idNazov ? divideRows(2, idNazov) : ['', ''];
    sB.appendLine('    << /V (' + prepisznakyFdf643(nazov[0], false) + ')/T (so-nazov1)>>');
    sB.appendLine('    << /V (' + prepisznakyFdf643(nazov[1], false) + ')/T (so-nazov2)>>');
    sB.appendLine('    << /V (' + prepisznakyFdf643(lrOrg.find("[id^='tbUlicaPril1c']").val() || '') + ')/T (so-ulica)>>');
    sB.appendLine('    << /V (' + prepisznakyFdf643(lrOrg.find("[id^='tbCisloDomuPril1c']").val() || '') + ')/T (so-cislo)>>');
    sB.appendLine('    << /V (' + prepisznakyFdf643(lrOrg.find("[id^='tbPSCPril1c']").val() || '') + ')/T (so-psc)>>');
    sB.appendLine('    << /V (' + prepisznakyFdf643(lrOrg.find("[id^='tbObecPril1c']").val() || '') + ')/T (so-obec)>>');
}

function vratFDFDatum(pole, d1, d2, d3, sB) {
    var textFDF = "";
    var datumVal = pole.val();

    if (!!datumVal) {
        sB.appendLine('    << /V (' + prepisznakyFdf643(datumVal.split(".")[0]) + ')/T (' + d1 + ')>>');
    }
    else {
        sB.appendLine('    << /V ()/T (' + d1 + ')>>');
    }
    if (!!datumVal) {
        sB.appendLine('    << /V (' + prepisznakyFdf643(datumVal.split(".")[1]) + ')/T (' + d2 + ')>>');
    }
    else {
        sB.appendLine('    << /V ()/T (' + d2 + ')>>');
    }
    if (!!datumVal) {
        sB.appendLine('    << /V (' + prepisznakyFdf643(datumVal.split(".")[2].substr(2, 2)) + ')/T (' + d3 + ')>>');
    }
    else {
        sB.appendLine('    << /V ()/T (' + d3 + ')>>');
    }
}

function removeSections(layoutrowid) {
    var poma = $("div[id^='" + layoutrowid + "']").length - 1
    if (poma > 1) {
        for (var pomb = poma; pomb > 3; pomb--) {
            var sender = layoutrowid;
            var removeButton = $('div[id^=' + sender + ']').last().find('#removeSection' + sender);
            removeSection(1, removeButton);
        }
    }
}

function emptyProject(layoutRow) {
    var allInputs = $(layoutRow).find(':input');
    var isEmptyProject = true;

    allInputs.each(function () {
        if (this.name != 'ProjektCislo' && this.name != 'PocetProjektov')
            if (this.value != '') {
                isEmptyProject = false;

                return false;
            }

    });

    return isEmptyProject;
}

var iban_data = new Array(
    new Country("Andorra", "AD", "0  4n 4n", "0  12   0 "),
    new Country("Albania", "AL", "0  8n 0 ", "0  16   0 "),
    new Country("Austria", "AT", "0  5n 0 ", "0  11n  0 "),
    new Country("Bosnia and Herzegovina",
        "BA", "0  3n 3n", "0   8n  2n"),
    new Country("Belgium", "BE", "0  3n 0 ", "0   7n  2n"),
    new Country("Bulgaria", "BG", "0  4a 4n", "2n  8   0 "),
    new Country("Switzerland", "CH", "0  5n 0 ", "0  12   0 "),
    new Country("Cyprus", "CY", "0  3n 5n", "0  16   0 "),
    new Country("Czech Republic", "CZ", "0  4n 0 ", "0  16n  0 "),
    new Country("Germany", "DE", "0  8n 0 ", "0  10n  0 "),
    new Country("Denmark", "DK", "0  4n 0 ", "0   9n  1n"),
    new Country("Estonia", "EE", "0  2n 0 ", "2n 11n  1n"),
    new Country("Spain", "ES", "0  4n 4n", "2n 10n  0 "),
    new Country("Finland", "FI", "0  6n 0 ", "0   7n  1n"),
    new Country("Faroe Islands", "FO", "0  4n 0 ", "0   9n  1n"),
    new Country("France", "FR", "0  5n 5n", "0  11   2n"),
    new Country("United Kingdom", "GB", "0  4a 6n", "0   8n  0 "),
    new Country("Georgia", "GE", "0  2a 0 ", "0  16n  0 "),
    new Country("Gibraltar", "GI", "0  4a 0 ", "0  15   0 "),
    new Country("Greenland", "GL", "0  4n 0 ", "0   9n  1n"),
    new Country("Greece", "GR", "0  3n 4n", "0  16   0 "),
    new Country("Croatia", "HR", "0  7n 0 ", "0  10n  0 "),
    new Country("Hungary", "HU", "0  3n 4n", "1n 15n  1n"),
    new Country("Ireland", "IE", "0  4a 6n", "0   8n  0 "),
    new Country("Israel", "IL", "0  3n 3n", "0  13n  0 "),
    new Country("Iceland", "IS", "0  4n 0 ", "2n 16n  0 "),
    new Country("Italy", "IT", "1a 5n 5n", "0  12   0 "),
    new Country("Kuwait", "KW", "0  4a 0 ", "0  22   0 "),
    new Country("Kazakhstan", "KZ", "0  3n 0 ", "0  13   0 "),
    new Country("Lebanon", "LB", "0  4n 0 ", "0  20   0 "),
    new Country("Liechtenstein", "LI", "0  5n 0 ", "0  12   0 "),
    new Country("Lithuania", "LT", "0  5n 0 ", "0  11n  0 "),
    new Country("Luxembourg", "LU", "0  3n 0 ", "0  13   0 "),
    new Country("Latvia", "LV", "0  4a 0 ", "0  13   0 "),
    new Country("Monaco", "MC", "0  5n 5n", "0  11   2n"),
    new Country("Montenegro", "ME", "0  3n 0 ", "0  13n  2n"),
    new Country("Macedonia, Former Yugoslav Republic of",
        "MK", "0  3n 0 ", "0  10   2n"),
    new Country("Mauritania", "MR", "0  5n 5n", "0  11n  2n"),
    new Country("Malta", "MT", "0  4a 5n", "0  18   0 "),
    new Country("Mauritius", "MU", "0  4a 4n", "0  15n  3a"),
    new Country("Netherlands", "NL", "0  4a 0 ", "0  10n  0 "),
    new Country("Norway", "NO", "0  4n 0 ", "0   6n  1n"),
    new Country("Poland", "PL", "0  8n 0 ", "0  16n  0 "),
    new Country("Portugal", "PT", "0  4n 4n", "0  11n  2n"),
    new Country("Romania", "RO", "0  4a 0 ", "0  16   0 "),
    new Country("Serbia", "RS", "0  3n 0 ", "0  13n  2n"),
    new Country("Saudi Arabia", "SA", "0  2n 0 ", "0  18   0 "),
    new Country("Sweden", "SE", "0  3n 0 ", "0  16n  1n"),
    new Country("Slovenia", "SI", "0  5n 0 ", "0   8n  2n"),
    new Country("Slovak Republic",
        "SK", "0  4n 0 ", "0  16n  0 "),
    new Country("San Marino", "SM", "1a 5n 5n", "0  12   0 "),
    new Country("Tunisia", "TN", "0  2n 3n", "0  13n  2n"),
    new Country("Turkey", "TR", "0  5n 0 ", "1  16   0 "),
    new Country("Ukraine", "UA", "0 6n 0", "0 19 0"));


// Samsung (TizenBrew) adapter: gives the shared script what webOS gives it.
// Back (10009) = history.back(); PalmSystem.platformBack() = exit; CH up/down (427/428) = PageUp/PageDown.
(function () {
  'use strict';
  if (location.hostname !== 'vivarium.st' || window.__vivTizen) return;
  window.__vivTizen = true;
  function exit() {
    try { tizen.application.getCurrentApplication().exit(); return; } catch (e) {}
    try { window.close(); } catch (e) {}
  }
  if (!window.PalmSystem) window.PalmSystem = { platformBack: exit };
  window.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (k === 10009) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (history.length > 1) history.back(); else exit();
    } else if (k === 427 || k === 428) {
      e.preventDefault(); e.stopImmediatePropagation();
      var ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { get: function () { return k === 427 ? 33 : 34; } });
      (document.activeElement || document.body || document.documentElement).dispatchEvent(ev);
    }
  }, true);
})();
// acorn 8.19.2 (MIT, https://github.com/acornjs/acorn), minified; loaded only on old TV engines (src/oldtv.js).
window.__vivAcorn=function(){var xe={exports:{}},Ne=xe.exports;return(function(g,X){typeof Ne=="object"&&typeof xe<"u"?X(Ne):typeof define=="function"&&define.amd?define(["exports"],X):(g=typeof globalThis<"u"?globalThis:g||self,X(g.acorn={}))})(this,(function(g){"use strict";var X=[509,0,227,0,150,4,294,9,1368,2,2,1,6,3,41,2,5,0,166,1,574,3,9,9,7,9,32,4,318,1,31,4,33,15,71,10,50,3,123,2,54,14,32,10,3,1,11,3,46,10,8,0,46,9,7,2,37,13,2,9,6,1,45,0,13,2,49,13,9,3,2,11,83,11,7,0,3,0,158,11,6,9,7,3,56,1,2,6,3,1,3,2,10,0,11,1,3,6,4,4,68,8,2,0,3,0,2,3,2,4,2,0,15,1,83,17,10,9,5,0,82,19,13,9,214,6,3,8,28,1,83,16,16,9,82,12,9,9,7,19,58,14,5,9,243,14,166,9,71,5,2,1,3,3,2,0,2,1,13,9,120,6,3,6,4,0,29,9,41,6,2,3,9,0,10,10,47,15,199,7,137,9,54,7,2,7,17,9,57,21,2,13,123,5,4,0,2,1,2,6,2,0,9,9,49,4,2,1,2,4,9,9,55,9,7,0,259,3,10,1,2,0,49,6,4,4,14,10,5350,0,7,14,11465,27,2343,9,87,9,39,4,60,6,26,9,535,9,470,0,2,54,8,3,82,0,12,1,19628,1,4178,9,519,45,3,22,481,1,61,4,4,5,9,7,3,6,31,3,149,2,12,2,9,1,3,0,33,1,1357,49,513,54,5,49,9,0,15,0,23,4,2,14,1361,6,2,16,3,6,2,1,2,4,101,0,161,6,10,9,357,0,62,13,499,13,245,1,2,9,233,0,3,0,8,1,6,0,475,6,110,6,6,9,4759,9,787719,239],Ve=[0,11,2,25,2,18,2,1,2,14,3,13,35,122,70,52,268,28,4,48,48,31,14,29,6,37,11,29,3,35,5,7,2,4,43,157,19,35,5,35,5,39,9,51,13,10,2,14,2,6,2,1,2,10,2,14,2,6,2,1,4,51,13,310,10,21,11,7,25,5,2,41,2,13,65,5,3,0,2,43,2,1,4,0,3,22,11,22,10,30,66,18,2,1,11,21,11,25,7,25,39,55,7,1,65,0,16,3,2,2,2,28,43,28,4,28,36,7,2,27,28,53,11,21,11,18,14,17,111,72,56,50,14,50,14,35,39,27,10,22,251,41,7,1,17,5,18,21,18,28,11,0,9,21,43,17,47,20,28,22,13,52,58,1,3,0,14,44,33,24,27,35,30,0,3,0,9,34,4,0,13,47,15,3,22,0,2,0,36,17,2,24,20,1,64,6,2,0,2,3,2,14,2,9,8,46,39,7,3,1,3,21,2,6,2,1,2,4,4,0,19,0,13,4,31,9,2,0,3,0,2,37,2,0,26,0,2,0,45,52,19,3,21,2,31,47,21,1,2,0,185,46,42,3,37,47,21,0,60,42,14,0,72,26,38,6,186,43,117,63,32,7,3,0,3,7,2,1,2,23,16,0,2,0,95,7,3,38,17,0,2,0,29,0,11,39,8,0,22,0,12,45,20,0,19,72,18,0,182,32,32,8,2,36,18,0,50,29,113,6,2,1,2,37,22,0,26,5,2,1,2,31,15,0,24,43,22,0,239,18,16,0,2,12,2,33,125,0,80,921,103,111,6,206,13,310,2314,96,16,1071,18,5,26,3994,6,582,6842,29,1763,568,8,30,18,78,18,29,19,47,17,3,32,20,6,18,433,44,212,63,33,24,3,24,45,74,6,0,67,12,65,1,2,0,15,4,10,7386,37,33,96,114,14,913,15,50,7710,3,2,6,2,1,2,296,10,0,30,2,3,0,15,4,8,395,2309,106,6,12,4,8,8,9,5991,84,2,70,2,1,3,0,3,1,3,3,2,11,2,0,2,6,2,64,2,3,3,7,2,6,2,27,2,3,2,4,2,0,4,6,2,340,2,24,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,7,1845,129,15,6,55,50,49,61,147,44,11,6,17,0,322,29,19,43,485,27,229,29,3,0,208,30,2,2,2,1,2,6,3,4,10,1,225,6,2,3,2,1,2,14,2,196,60,67,8,0,1205,3,2,26,2,1,2,0,3,0,2,9,2,3,2,0,2,0,7,0,5,0,2,0,2,0,2,2,2,1,2,0,3,0,2,0,2,0,2,0,2,0,2,1,2,0,3,3,2,6,2,3,2,3,2,0,2,9,2,16,6,2,2,4,2,16,4421,42719,33,4382,2,5773,3,7472,16,621,2467,541,1507,4938,6,8489,39815,11327],yt="\u200C\u200D\xB7\u0300-\u036F\u0387\u0483-\u0487\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09E6-\u09EF\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AE6-\u0AEF\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B62\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CE6-\u0CEF\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D66-\u0D6F\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0ED0-\u0ED9\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19DA\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u203F\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\u30FB\uA620-\uA629\uA66F\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F1\uA8FF-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F\uFF65",Te="\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC",me={3:"abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",5:"class enum extends super const export import",6:"enum",strict:"implements interface let package private protected public static yield",strictBind:"eval arguments"},ve="break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this",Ct={5:ve,"5module":ve+" export import",6:ve+" const class extends export import super"},Le=/^in(stanceof)?$/,_t=new RegExp("["+Te+"]"),St=new RegExp("["+Te+yt+"]");function ge(e,t){for(var i=65536,s=0;s<t.length;s+=2){if(i+=t[s],i>e)return!1;if(i+=t[s+1],i>=e)return!0}return!1}function T(e,t){return e<65?e===36:e<91?!0:e<97?e===95:e<123?!0:e<=65535?e>=170&&_t.test(String.fromCharCode(e)):t===!1?!1:ge(e,Ve)}function L(e,t){return e<48?e===36:e<58?!0:e<65?!1:e<91?!0:e<97?e===95:e<123?!0:e<=65535?e>=170&&St.test(String.fromCharCode(e)):t===!1?!1:ge(e,Ve)||ge(e,X)}var v=function(t,i){i===void 0&&(i={}),this.label=t,this.keyword=i.keyword,this.beforeExpr=!!i.beforeExpr,this.startsExpr=!!i.startsExpr,this.isLoop=!!i.isLoop,this.isAssign=!!i.isAssign,this.prefix=!!i.prefix,this.postfix=!!i.postfix,this.binop=i.binop||null,this.updateContext=null};function A(e,t){return new v(e,{beforeExpr:!0,binop:t})}var I={beforeExpr:!0},w={startsExpr:!0},Z={};function m(e,t){return t===void 0&&(t={}),t.keyword=e,Z[e]=new v(e,t)}var a={num:new v("num",w),regexp:new v("regexp",w),string:new v("string",w),name:new v("name",w),privateId:new v("privateId",w),eof:new v("eof"),bracketL:new v("[",{beforeExpr:!0,startsExpr:!0}),bracketR:new v("]"),braceL:new v("{",{beforeExpr:!0,startsExpr:!0}),braceR:new v("}"),parenL:new v("(",{beforeExpr:!0,startsExpr:!0}),parenR:new v(")"),comma:new v(",",I),semi:new v(";",I),colon:new v(":",I),dot:new v("."),question:new v("?",I),questionDot:new v("?."),arrow:new v("=>",I),template:new v("template"),invalidTemplate:new v("invalidTemplate"),ellipsis:new v("...",I),backQuote:new v("`",w),dollarBraceL:new v("${",{beforeExpr:!0,startsExpr:!0}),eq:new v("=",{beforeExpr:!0,isAssign:!0}),assign:new v("_=",{beforeExpr:!0,isAssign:!0}),incDec:new v("++/--",{prefix:!0,postfix:!0,startsExpr:!0}),prefix:new v("!/~",{beforeExpr:!0,prefix:!0,startsExpr:!0}),logicalOR:A("||",1),logicalAND:A("&&",2),bitwiseOR:A("|",3),bitwiseXOR:A("^",4),bitwiseAND:A("&",5),equality:A("==/!=/===/!==",6),relational:A("</>/<=/>=",7),bitShift:A("<</>>/>>>",8),plusMin:new v("+/-",{beforeExpr:!0,binop:9,prefix:!0,startsExpr:!0}),modulo:A("%",10),star:A("*",10),slash:A("/",10),starstar:new v("**",{beforeExpr:!0}),coalesce:A("??",1),_break:m("break"),_case:m("case",I),_catch:m("catch"),_continue:m("continue"),_debugger:m("debugger"),_default:m("default",I),_do:m("do",{isLoop:!0,beforeExpr:!0}),_else:m("else",I),_finally:m("finally"),_for:m("for",{isLoop:!0}),_function:m("function",w),_if:m("if"),_return:m("return",I),_switch:m("switch"),_throw:m("throw",I),_try:m("try"),_var:m("var"),_const:m("const"),_while:m("while",{isLoop:!0}),_with:m("with"),_new:m("new",{beforeExpr:!0,startsExpr:!0}),_this:m("this",w),_super:m("super",w),_class:m("class",w),_extends:m("extends",I),_export:m("export"),_import:m("import",w),_null:m("null",w),_true:m("true",w),_false:m("false",w),_in:m("in",{beforeExpr:!0,binop:7}),_instanceof:m("instanceof",{beforeExpr:!0,binop:7}),_typeof:m("typeof",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_void:m("void",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_delete:m("delete",{beforeExpr:!0,prefix:!0,startsExpr:!0})},Re=typeof Map=="function"?new Map(Object.entries(Z)):null,kt=Re?function(e){return Re.get(e)}:function(e){return Z[e]},k=/\r\n?|\n|\u2028|\u2029/,Oe=new RegExp(k.source,"g");function U(e){return e===10||e===13||e===8232||e===8233}function Be(e,t,i){i===void 0&&(i=e.length);for(var s=t;s<i;s++){var r=e.charCodeAt(s);if(U(r))return s<i-1&&r===13&&e.charCodeAt(s+1)===10?s+2:s+1}return-1}var be=/[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,wt=/(?:[\n\r\u2028\u2029]\s*(:?-->.*)?|\s|\/\/.*|<!--.*|\/\*[^]*?\*\/)*/g,At=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;function J(e){return e?At:wt}var Fe=Object.prototype,It=Fe.hasOwnProperty,Et=Fe.toString,W=Object.hasOwn||(function(e,t){return It.call(e,t)}),De=Array.isArray||(function(e){return Et.call(e)==="[object Array]"}),Me=Object.create(null);function D(e){return Me[e]||(Me[e]=new RegExp("^(?:"+e.replace(/ /g,"|")+")$"))}function O(e){return e<=65535?String.fromCharCode(e):(e-=65536,String.fromCharCode((e>>10)+55296,(e&1023)+56320))}var Pt=/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/,H=function(t,i){this.line=t,this.column=i};H.prototype.offset=function(t){return new H(this.line,this.column+t)};var $=function(t,i,s){this.start=i,this.end=s,t.sourceFile!==null&&(this.source=t.sourceFile)};function ye(e,t){for(var i=1,s=0;;){var r=Be(e,s,t);if(r<0)return new H(i,t-s);++i,s=r}}var re={ecmaVersion:null,sourceType:"script",strict:!1,onInsertedSemicolon:null,onTrailingComma:null,allowReserved:null,allowReturnOutsideFunction:!1,allowImportExportEverywhere:!1,allowAwaitOutsideFunction:null,allowSuperOutsideMethod:null,allowHashBang:!1,checkPrivateFields:!0,locations:!1,startLocation:null,onToken:null,onComment:null,ranges:!1,program:null,sourceFile:null,directSourceFile:null,preserveParens:!1},Ue=!1;function Nt(e){var t={};for(var i in re)t[i]=e&&W(e,i)?e[i]:re[i];if(t.ecmaVersion==="latest"?t.ecmaVersion=1e8:t.ecmaVersion==null?(!Ue&&typeof console=="object"&&console.warn&&(Ue=!0,console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)),t.ecmaVersion=11):t.ecmaVersion>=2015&&(t.ecmaVersion-=2009),t.allowReserved==null&&(t.allowReserved=t.ecmaVersion<5),(!e||e.allowHashBang==null)&&(t.allowHashBang=t.ecmaVersion>=14),De(t.onToken)){var s=t.onToken;t.onToken=function(r){return s.push(r)}}if(De(t.onComment)&&(t.onComment=Vt(t,t.onComment)),t.sourceType==="commonjs"&&t.allowAwaitOutsideFunction)throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs");return t}function Vt(e,t){return function(i,s,r,n,u,o){var h={type:i?"Block":"Line",value:s,start:r,end:n};e.locations&&(h.loc=new $(this,u,o)),e.ranges&&(h.range=[r,n]),t.push(h)}}var q=1,j=2,Ce=4,qe=8,_e=16,je=32,ne=64,Ge=128,G=256,ee=512,We=1024,ue=q|j|G;function Se(e,t){return j|(e?Ce:0)|(t?qe:0)}var oe=0,ke=1,B=2,He=3,ze=4,Ke=5,C=function(t,i,s){this.options=t=Nt(t),this.sourceFile=t.sourceFile,this.keywords=D(Ct[t.ecmaVersion>=6?6:t.sourceType==="module"?"5module":5]);var r="";t.allowReserved!==!0&&(r=me[t.ecmaVersion>=6?6:t.ecmaVersion===5?5:3],t.sourceType==="module"&&(r+=" await")),this.reservedWords=D(r);var n=(r?r+" ":"")+me.strict;this.reservedWordsStrict=D(n),this.reservedWordsStrictBind=D(n+" "+me.strictBind),this.input=String(i),this.containsEsc=!1,this.pos=s||0,this.curLine=1,t.startLocation?(this.lineStart=this.pos-t.startLocation.column,this.curLine=t.startLocation.line):s?(this.lineStart=this.input.lastIndexOf(`
`,s-1)+1,this.options.locations&&(this.curLine=this.input.slice(0,this.lineStart).split(k).length)):this.lineStart=0,this.type=a.eof,this.value=null,this.start=this.end=this.pos,this.startLoc=this.endLoc=this.curPosition(),this.lastTokEndLoc=this.lastTokStartLoc=null,this.lastTokStart=this.lastTokEnd=this.pos,this.context=this.initialContext(),this.exprAllowed=!0,this.inModule=t.sourceType==="module",this.strict=this.inModule||t.strict===!0||this.strictDirective(this.pos),this.potentialArrowAt=-1,this.potentialArrowInForAwait=!1,this.statementStart=-1,this.yieldPos=this.awaitPos=this.awaitIdentPos=0,this.labels=[],this.undefinedExports=Object.create(null),this.pos===0&&t.allowHashBang&&this.input.slice(0,2)==="#!"&&this.skipLineComment(2),this.scopeStack=[],this.enterScope(this.options.sourceType==="commonjs"?j:q),this.regexpState=null,this.privateNameStack=[]},E={inFunction:{configurable:!0},inGenerator:{configurable:!0},inAsync:{configurable:!0},canAwait:{configurable:!0},allowReturn:{configurable:!0},allowSuper:{configurable:!0},allowDirectSuper:{configurable:!0},treatFunctionsAsVar:{configurable:!0},allowNewDotTarget:{configurable:!0},allowUsing:{configurable:!0},inClassStaticBlock:{configurable:!0}};C.prototype.parse=function(){var t=this,i=this.options.program||this.startNode();return this.nextToken(),this.catchStackOverflow(function(){return t.parseTopLevel(i)})},E.inFunction.get=function(){return(this.currentVarScope().flags&j)>0},E.inGenerator.get=function(){return(this.currentVarScope().flags&qe)>0},E.inAsync.get=function(){return(this.currentVarScope().flags&Ce)>0},E.canAwait.get=function(){for(var e=this.scopeStack.length-1;e>=0;e--){var t=this.scopeStack[e],i=t.flags;if(i&(G|ee))return!1;if(i&j)return(i&Ce)>0}return this.inModule&&this.options.ecmaVersion>=13||this.options.allowAwaitOutsideFunction},E.allowReturn.get=function(){return!!(this.inFunction||this.options.allowReturnOutsideFunction&&this.currentVarScope().flags&q)},E.allowSuper.get=function(){var e=this.currentThisScope(),t=e.flags;return(t&ne)>0||this.options.allowSuperOutsideMethod},E.allowDirectSuper.get=function(){return(this.currentThisScope().flags&Ge)>0},E.treatFunctionsAsVar.get=function(){return this.treatFunctionsAsVarInScope(this.currentScope())},E.allowNewDotTarget.get=function(){for(var e=this.scopeStack.length-1;e>=0;e--){var t=this.scopeStack[e],i=t.flags;if(i&(G|ee)||i&j&&!(i&_e))return!0}return!1},E.allowUsing.get=function(){var e=this.currentScope(),t=e.flags;return!(t&We||!this.inModule&&t&q)},E.inClassStaticBlock.get=function(){return(this.currentVarScope().flags&G)>0},C.extend=function(){for(var t=[],i=arguments.length;i--;)t[i]=arguments[i];for(var s=this,r=0;r<t.length;r++)s=t[r](s);return s},C.parse=function(t,i){return new this(i,t).parse()},C.parseExpressionAt=function(t,i,s){var r=new this(s,t,i);return r.nextToken(),r.parseExpression()},C.tokenizer=function(t,i){return new this(i,t)},Object.defineProperties(C.prototype,E);var S=C.prototype,Tt=/^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;S.strictDirective=function(e){if(this.options.ecmaVersion<5)return!1;for(var t=J(this.inModule);;){t.lastIndex=e,e+=t.exec(this.input)[0].length;var i=Tt.exec(this.input.slice(e));if(!i)return!1;if((i[1]||i[2])==="use strict"){t.lastIndex=e+i[0].length;var s=t.exec(this.input),r=s.index+s[0].length,n=this.input.charAt(r);return r===this.input.length||n===";"||n==="}"||k.test(s[0])&&!(/[(`.[/*%<>=,?^&]/.test(n)||(n==="+"||n==="-")&&this.input.charAt(r+1)!==n||n==="!"&&this.input.charAt(r+1)==="="||n==="i"&&Lt(this,r))}e+=i[0].length,t.lastIndex=e,e+=t.exec(this.input)[0].length,this.input[e]===";"&&e++}};function Lt(e,t){for(var i=t+1,s=Math.min(e.input.length,t+11);i<s;){var r=e.fullCharCodeAt(i);if(!L(r,!0))break;i+=r<=65535?1:2}return e.input.charCodeAt(i)===92?!1:i===t+2&&e.input.slice(t,i)==="in"||i===t+10&&e.input.slice(t,i)==="instanceof"}S.eat=function(e){return this.type===e?(this.next(),!0):!1},S.isContextual=function(e){return this.type===a.name&&this.value===e&&!this.containsEsc},S.eatContextual=function(e){return this.isContextual(e)?(this.next(),!0):!1},S.catchStackOverflow=function(e){try{return e()}catch(t){if(t instanceof Error&&(/\bstack\b.*\b(exceeded|overflow)\b/i.test(t.message)||/\btoo much recursion\b/i.test(t.message)))this.raise(this.start,"Not enough stack space to parse input");else throw t}},S.expectContextual=function(e){this.eatContextual(e)||this.unexpected()},S.canInsertSemicolon=function(){return this.type===a.eof||this.type===a.braceR||k.test(this.input.slice(this.lastTokEnd,this.start))},S.insertSemicolon=function(){if(this.canInsertSemicolon())return this.options.onInsertedSemicolon&&this.options.onInsertedSemicolon(this.lastTokEnd,this.lastTokEndLoc),!0},S.semicolon=function(){!this.eat(a.semi)&&!this.insertSemicolon()&&this.unexpected()},S.afterTrailingComma=function(e,t){if(this.type===e)return this.options.onTrailingComma&&this.options.onTrailingComma(this.lastTokStart,this.lastTokStartLoc),t||this.next(),!0},S.expect=function(e){this.eat(e)||this.unexpected()},S.unexpected=function(e){this.raise(e!=null?e:this.start,"Unexpected token")};var he=function(){this.shorthandAssign=this.trailingComma=this.parenthesizedAssign=this.parenthesizedBind=this.doubleProto=-1};S.checkPatternErrors=function(e,t){if(e){e.trailingComma>-1&&this.raiseRecoverable(e.trailingComma,"Comma is not permitted after the rest element");var i=t?e.parenthesizedAssign:e.parenthesizedBind;i>-1&&this.raiseRecoverable(i,t?"Assigning to rvalue":"Parenthesized pattern")}},S.checkExpressionErrors=function(e,t){if(!e)return!1;var i=e.shorthandAssign,s=e.doubleProto;if(!t)return i>=0||s>=0;i>=0&&this.raise(i,"Shorthand property assignments are valid only in destructuring patterns"),s>=0&&this.raiseRecoverable(s,"Redefinition of __proto__ property")},S.checkYieldAwaitInDefaultParams=function(){this.yieldPos&&(!this.awaitPos||this.yieldPos<this.awaitPos)&&this.raise(this.yieldPos,"Yield expression cannot be a default value"),this.awaitPos&&this.raise(this.awaitPos,"Await expression cannot be a default value")},S.isSimpleAssignTarget=function(e){return e.type==="ParenthesizedExpression"?this.isSimpleAssignTarget(e.expression):e.type==="Identifier"||e.type==="MemberExpression"};var l=C.prototype;l.parseTopLevel=function(e){var t=Object.create(null);for(e.body||(e.body=[]);this.type!==a.eof;){var i=this.parseStatement(null,!0,t);e.body.push(i)}if(this.inModule)for(var s=0,r=Object.keys(this.undefinedExports);s<r.length;s+=1){var n=r[s];this.raiseRecoverable(this.undefinedExports[n].start,"Export '"+n+"' is not defined")}return this.adaptDirectivePrologue(e.body),this.next(),e.sourceType=this.options.sourceType==="commonjs"?"script":this.options.sourceType,this.finishNode(e,"Program")};var we={kind:"loop"},Rt={kind:"switch"};l.isLet=function(e){if(this.options.ecmaVersion<6||!this.isContextual("let"))return!1;var t=J(this.inModule);t.lastIndex=this.pos;var i=t.exec(this.input),s=this.pos+i[0].length,r=this.fullCharCodeAt(s);if(r===91||r===92)return!0;if(e)return!1;if(r===123)return!0;if(T(r)){var n=s;do s+=r<=65535?1:2;while(L(r=this.fullCharCodeAt(s)));if(r===92)return!0;var u=this.input.slice(n,s);if(!Le.test(u))return!0}return!1},l.isAsyncFunction=function(){if(this.options.ecmaVersion<8||!this.isContextual("async"))return!1;var e=J(this.inModule);e.lastIndex=this.pos;var t=e.exec(this.input),i=this.pos+t[0].length,s;return!k.test(this.input.slice(this.pos,i))&&this.input.slice(i,i+8)==="function"&&(i+8===this.input.length||!(L(s=this.fullCharCodeAt(i+8))||s===92))},l.isUsingKeyword=function(e,t){if(this.options.ecmaVersion<17||!this.isContextual(e?"await":"using"))return!1;var i=J(this.inModule);i.lastIndex=this.pos;var s=i.exec(this.input),r=this.pos+s[0].length;if(k.test(this.input.slice(this.pos,r)))return!1;if(e){var n=r+5,u;if(this.input.slice(r,n)!=="using"||n===this.input.length||L(u=this.fullCharCodeAt(n))||u===92)return!1;i.lastIndex=n;var o=i.exec(this.input);if(r=n+o[0].length,o&&k.test(this.input.slice(n,r)))return!1}var h=this.fullCharCodeAt(r);if(!T(h)&&h!==92)return!1;var f=r;do r+=h<=65535?1:2;while(L(h=this.fullCharCodeAt(r)));if(h===92)return!0;var d=this.input.slice(f,r);if(Le.test(d))return!1;if(t&&!e&&d==="of"){i.lastIndex=r;var y=i.exec(this.input);if(r=r+y[0].length,this.input.charCodeAt(r)!==61||(h=this.input.charCodeAt(r+1))===61||h===62)return!1}return!0},l.isAwaitUsing=function(e){return this.isUsingKeyword(!0,e)},l.isUsing=function(e){return this.isUsingKeyword(!1,e)},l.parseStatement=function(e,t,i){var s=this.type,r=this.startNode(),n;switch(this.statementStart=this.start,this.isLet(e)&&(s=a._var,n="let"),s){case a._break:case a._continue:return this.parseBreakContinueStatement(r,s.keyword);case a._debugger:return this.parseDebuggerStatement(r);case a._do:return this.parseDoStatement(r);case a._for:return this.parseForStatement(r);case a._function:return e&&(this.strict||e!=="if"&&e!=="label")&&this.options.ecmaVersion>=6&&this.unexpected(),this.parseFunctionStatement(r,!1,!e);case a._class:return e&&this.unexpected(),this.parseClass(r,!0);case a._if:return this.parseIfStatement(r);case a._return:return this.parseReturnStatement(r);case a._switch:return this.parseSwitchStatement(r);case a._throw:return this.parseThrowStatement(r);case a._try:return this.parseTryStatement(r);case a._const:case a._var:return n=n||this.value,e&&n!=="var"&&this.unexpected(),this.parseVarStatement(r,n);case a._while:return this.parseWhileStatement(r);case a._with:return this.parseWithStatement(r);case a.braceL:return this.parseBlock(!0,r);case a.semi:return this.parseEmptyStatement(r);case a._export:case a._import:if(this.options.ecmaVersion>10&&s===a._import){var u=J(this.inModule);u.lastIndex=this.pos;var o=u.exec(this.input),h=this.pos+o[0].length,f=this.input.charCodeAt(h);if(f===40||f===46)return this.parseExpressionStatement(r,this.parseExpression())}return this.options.allowImportExportEverywhere||(t||this.raise(this.start,"'import' and 'export' may only appear at the top level"),this.inModule||this.raise(this.start,"'import' and 'export' may appear only with 'sourceType: module'")),s===a._import?this.parseImport(r):this.parseExport(r,i);default:if(this.isAsyncFunction())return e&&this.unexpected(),this.next(),this.parseFunctionStatement(r,!0,!e);var d=this.isAwaitUsing(!1)?"await using":this.isUsing(!1)?"using":null;if(d)return this.allowUsing||this.raise(this.start,"Using declaration cannot appear in the top level when source type is `script` or in the bare case statement"),e&&this.raise(this.start,"Using declaration is not allowed in single-statement positions"),d==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.next(),this.parseVar(r,!1,d),this.semicolon(),this.finishNode(r,"VariableDeclaration");var y=this.value,_=this.parseExpression();return s===a.name&&_.type==="Identifier"&&this.eat(a.colon)?this.parseLabeledStatement(r,y,_,e):this.parseExpressionStatement(r,_)}},l.parseBreakContinueStatement=function(e,t){var i=t==="break";this.next(),this.eat(a.semi)||this.insertSemicolon()?e.label=null:this.type!==a.name?this.unexpected():(e.label=this.parseIdent(!0),this.semicolon());for(var s=0;s<this.labels.length;++s){var r=this.labels[s];if((e.label==null||r.name===e.label.name)&&(r.kind!=null&&(i||r.kind==="loop")||e.label&&i))break}return s===this.labels.length&&this.raise(e.start,"Unsyntactic "+t),this.finishNode(e,i?"BreakStatement":"ContinueStatement")},l.parseDebuggerStatement=function(e){return this.next(),this.semicolon(),this.finishNode(e,"DebuggerStatement")},l.parseDoStatement=function(e){return this.next(),this.labels.push(we),e.body=this.parseStatement("do"),this.labels.pop(),this.expect(a._while),e.test=this.parseParenExpression(),this.options.ecmaVersion>=6?this.eat(a.semi):this.semicolon(),this.finishNode(e,"DoWhileStatement")},l.parseForStatement=function(e){this.next();var t=this.options.ecmaVersion>=9&&this.canAwait&&this.eatContextual("await")?this.lastTokStart:-1;if(this.labels.push(we),this.enterScope(0),this.expect(a.parenL),this.type===a.semi)return t>-1&&this.unexpected(t),this.parseFor(e,null);var i=this.isLet();if(this.type===a._var||this.type===a._const||i){var s=this.startNode(),r=i?"let":this.value;return this.next(),this.parseVar(s,!0,r),this.finishNode(s,"VariableDeclaration"),this.parseForAfterInit(e,s,t)}var n=this.isContextual("let"),u=!1,o=this.isUsing(!0)?"using":this.isAwaitUsing(!0)?"await using":null;if(o){var h=this.startNode();return this.next(),o==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.parseVar(h,!0,o),this.finishNode(h,"VariableDeclaration"),this.parseForAfterInit(e,h,t)}var f=this.containsEsc,d=new he,y=this.start,_=t>-1?this.parseExprSubscripts(d,"await"):this.parseExpression(!0,d);return this.type===a._in||(u=this.options.ecmaVersion>=6&&this.isContextual("of"))?(t>-1?(this.type===a._in&&this.unexpected(t),e.await=!0):u&&this.options.ecmaVersion>=8&&(_.start===y&&!f&&_.type==="Identifier"&&_.name==="async"?this.unexpected():this.options.ecmaVersion>=9&&(e.await=!1)),n&&u&&this.raise(_.start,"The left-hand side of a for-of loop may not start with 'let'."),this.toAssignable(_,!1,d),this.checkLValPattern(_),this.parseForIn(e,_)):(this.checkExpressionErrors(d,!0),t>-1&&this.unexpected(t),this.parseFor(e,_))},l.parseForAfterInit=function(e,t,i){return(this.type===a._in||this.options.ecmaVersion>=6&&this.isContextual("of"))&&t.declarations.length===1?(this.type===a._in?((t.kind==="using"||t.kind==="await using")&&!t.declarations[0].init&&this.raise(this.start,"Using declaration is not allowed in for-in loops"),this.options.ecmaVersion>=9&&i>-1&&this.unexpected(i)):this.options.ecmaVersion>=9&&(e.await=i>-1),this.parseForIn(e,t)):(i>-1&&this.unexpected(i),this.parseFor(e,t))},l.parseFunctionStatement=function(e,t,i){return this.next(),this.parseFunction(e,te|(i?0:Ae),!1,t)},l.parseIfStatement=function(e){return this.next(),e.test=this.parseParenExpression(),e.consequent=this.parseStatement("if"),e.alternate=this.eat(a._else)?this.parseStatement("if"):null,this.finishNode(e,"IfStatement")},l.parseReturnStatement=function(e){return this.allowReturn||this.raise(this.start,"'return' outside of function"),this.next(),this.eat(a.semi)||this.insertSemicolon()?e.argument=null:(e.argument=this.parseExpression(),this.semicolon()),this.finishNode(e,"ReturnStatement")},l.parseSwitchStatement=function(e){this.next(),e.discriminant=this.parseParenExpression(),e.cases=[],this.expect(a.braceL),this.labels.push(Rt),this.enterScope(We);for(var t,i=!1;this.type!==a.braceR;)if(this.type===a._case||this.type===a._default){var s=this.type===a._case;t&&this.finishNode(t,"SwitchCase"),e.cases.push(t=this.startNode()),t.consequent=[],this.next(),s?t.test=this.parseExpression():(i&&this.raiseRecoverable(this.lastTokStart,"Multiple default clauses"),i=!0,t.test=null),this.expect(a.colon)}else t||this.unexpected(),t.consequent.push(this.parseStatement(null));return this.exitScope(),t&&this.finishNode(t,"SwitchCase"),this.next(),this.labels.pop(),this.finishNode(e,"SwitchStatement")},l.parseThrowStatement=function(e){return this.next(),k.test(this.input.slice(this.lastTokEnd,this.start))&&this.raise(this.lastTokEnd,"Illegal newline after throw"),e.argument=this.parseExpression(),this.semicolon(),this.finishNode(e,"ThrowStatement")};var Ot=[];l.parseCatchClauseParam=function(){var e=this.parseBindingAtom(),t=e.type==="Identifier";return this.enterScope(t?je:0),this.checkLValPattern(e,t?ze:B),this.expect(a.parenR),e},l.parseTryStatement=function(e){if(this.next(),e.block=this.parseBlock(),e.handler=null,this.type===a._catch){var t=this.startNode();this.next(),this.eat(a.parenL)?t.param=this.parseCatchClauseParam():(this.options.ecmaVersion<10&&this.unexpected(),t.param=null,this.enterScope(0)),t.body=this.parseBlock(!1),this.exitScope(),e.handler=this.finishNode(t,"CatchClause")}return e.finalizer=this.eat(a._finally)?this.parseBlock():null,!e.handler&&!e.finalizer&&this.raise(e.start,"Missing catch or finally clause"),this.finishNode(e,"TryStatement")},l.parseVarStatement=function(e,t,i){return this.next(),this.parseVar(e,!1,t,i),this.semicolon(),this.finishNode(e,"VariableDeclaration")},l.parseWhileStatement=function(e){return this.next(),e.test=this.parseParenExpression(),this.labels.push(we),e.body=this.parseStatement("while"),this.labels.pop(),this.finishNode(e,"WhileStatement")},l.parseWithStatement=function(e){return this.strict&&this.raise(this.start,"'with' in strict mode"),this.next(),e.object=this.parseParenExpression(),e.body=this.parseStatement("with"),this.finishNode(e,"WithStatement")},l.parseEmptyStatement=function(e){return this.next(),this.finishNode(e,"EmptyStatement")},l.parseLabeledStatement=function(e,t,i,s){for(var r=0,n=this.labels;r<n.length;r+=1){var u=n[r];u.name===t&&this.raise(i.start,"Label '"+t+"' is already declared")}for(var o=this.type.isLoop?"loop":this.type===a._switch?"switch":null,h=this.labels.length-1;h>=0;h--){var f=this.labels[h];if(f.statementStart===e.start)f.statementStart=this.start,f.kind=o;else break}return this.labels.push({name:t,kind:o,statementStart:this.start}),e.body=this.parseStatement(s?s.indexOf("label")===-1?s+"label":s:"label"),this.labels.pop(),e.label=i,this.finishNode(e,"LabeledStatement")},l.parseExpressionStatement=function(e,t){return e.expression=t,this.semicolon(),this.finishNode(e,"ExpressionStatement")},l.parseBlock=function(e,t,i){for(e===void 0&&(e=!0),t===void 0&&(t=this.startNode()),t.body=[],this.expect(a.braceL),e&&this.enterScope(0);this.type!==a.braceR;){var s=this.parseStatement(null);t.body.push(s)}return i&&(this.strict=!1),this.next(),e&&this.exitScope(),this.finishNode(t,"BlockStatement")},l.parseFor=function(e,t){return e.init=t,this.expect(a.semi),e.test=this.type===a.semi?null:this.parseExpression(),this.expect(a.semi),e.update=this.type===a.parenR?null:this.parseExpression(),this.expect(a.parenR),e.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(e,"ForStatement")},l.parseForIn=function(e,t){var i=this.type===a._in;return this.next(),t.type==="VariableDeclaration"&&t.declarations[0].init!=null&&(!i||this.options.ecmaVersion<8||this.strict||t.kind!=="var"||t.declarations[0].id.type!=="Identifier")&&this.raise(t.start,(i?"for-in":"for-of")+" loop variable declaration may not have an initializer"),e.left=t,e.right=i?this.parseExpression():this.parseMaybeAssign(),this.expect(a.parenR),e.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(e,i?"ForInStatement":"ForOfStatement")},l.parseVar=function(e,t,i,s){for(e.declarations=[],e.kind=i;;){var r=this.startNode();if(this.parseVarId(r,i),this.eat(a.eq)?r.init=this.parseMaybeAssign(t):!s&&(i==="const"||i==="using"||i==="await using"||r.id.type!=="Identifier")&&!(t&&(this.type===a._in||this.options.ecmaVersion>=6&&this.isContextual("of")))?this.raise(this.lastTokEnd,r.id.type!=="Identifier"?"Complex binding patterns require an initialization value":"Missing initializer in "+i+" declaration"):r.init=null,e.declarations.push(this.finishNode(r,"VariableDeclarator")),!this.eat(a.comma))break}return e},l.parseVarId=function(e,t){e.id=t==="using"||t==="await using"?this.parseIdent():this.parseBindingAtom(),this.checkLValPattern(e.id,t==="var"?ke:B,!1)};var te=1,Ae=2,Qe=4;l.parseFunction=function(e,t,i,s,r){this.initFunction(e),(this.options.ecmaVersion>=9||this.options.ecmaVersion>=6&&!s)&&(this.type===a.star&&t&Ae&&this.unexpected(),e.generator=this.eat(a.star)),this.options.ecmaVersion>=8&&(e.async=!!s),t&te&&(e.id=t&Qe&&this.type!==a.name?null:this.parseIdent(),e.id&&!(t&Ae)&&this.checkLValSimple(e.id,this.strict||e.generator||e.async?this.treatFunctionsAsVar?ke:B:He));var n=this.yieldPos,u=this.awaitPos,o=this.awaitIdentPos;return this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(Se(e.async,e.generator)),t&te||(e.id=this.type===a.name?this.parseIdent():null),this.parseFunctionParams(e),this.parseFunctionBody(e,i,!1,r),this.yieldPos=n,this.awaitPos=u,this.awaitIdentPos=o,this.finishNode(e,t&te?"FunctionDeclaration":"FunctionExpression")},l.parseFunctionParams=function(e){this.expect(a.parenL),e.params=this.parseBindingList(a.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams()},l.parseClass=function(e,t){this.next();var i=this.strict;this.strict=!0,this.parseClassId(e,t),this.parseClassSuper(e);var s=this.enterClassBody(),r=this.startNode(),n=!1;for(r.body=[],this.expect(a.braceL);this.type!==a.braceR;){var u=this.parseClassElement(e.superClass!==null);u&&(r.body.push(u),u.type==="MethodDefinition"&&u.kind==="constructor"?(n&&this.raiseRecoverable(u.start,"Duplicate constructor in the same class"),n=!0):u.key&&u.key.type==="PrivateIdentifier"&&Bt(s,u)&&this.raiseRecoverable(u.key.start,"Identifier '#"+u.key.name+"' has already been declared"))}return this.strict=i,this.next(),e.body=this.finishNode(r,"ClassBody"),this.exitClassBody(),this.finishNode(e,t?"ClassDeclaration":"ClassExpression")},l.parseClassElement=function(e){if(this.eat(a.semi))return null;var t=this.options.ecmaVersion,i=this.startNode(),s="",r=!1,n=!1,u="method",o=!1;if(this.eatContextual("static")){if(t>=13&&this.eat(a.braceL))return this.parseClassStaticBlock(i),i;this.isClassElementNameStart()||this.type===a.star?o=!0:s="static"}if(i.static=o,!s&&t>=8&&this.eatContextual("async")&&((this.isClassElementNameStart()||this.type===a.star)&&!this.canInsertSemicolon()?n=!0:s="async"),!s&&(t>=9||!n)&&this.eat(a.star)&&(r=!0),!s&&!n&&!r){var h=this.value;(this.eatContextual("get")||this.eatContextual("set"))&&(this.isClassElementNameStart()?u=h:s=h)}if(s?(i.computed=!1,i.key=this.startNodeAt(this.lastTokStart,this.lastTokStartLoc),i.key.name=s,this.finishNode(i.key,"Identifier")):this.parseClassElementName(i),t<13||this.type===a.parenL||u!=="method"||r||n){var f=!i.static&&ce(i,"constructor"),d=f&&e;f&&u!=="method"&&this.raise(i.key.start,"Constructor can't have get/set modifier"),i.kind=f?"constructor":u,this.parseClassMethod(i,r,n,d)}else this.parseClassField(i);return i},l.isClassElementNameStart=function(){return this.type===a.name||this.type===a.privateId||this.type===a.num||this.type===a.string||this.type===a.bracketL||this.type.keyword},l.parseClassElementName=function(e){this.type===a.privateId?(this.value==="constructor"&&this.raise(this.start,"Classes can't have an element named '#constructor'"),e.computed=!1,e.key=this.parsePrivateIdent()):this.parsePropertyName(e)},l.parseClassMethod=function(e,t,i,s){var r=e.key;e.kind==="constructor"?(t&&this.raise(r.start,"Constructor can't be a generator"),i&&this.raise(r.start,"Constructor can't be an async method")):e.static&&ce(e,"prototype")&&this.raise(r.start,"Classes may not have a static property named prototype");var n=e.value=this.parseMethod(t,i,s);return e.kind==="get"&&n.params.length!==0&&this.raiseRecoverable(n.start,"getter should have no params"),e.kind==="set"&&n.params.length!==1&&this.raiseRecoverable(n.start,"setter should have exactly one param"),e.kind==="set"&&n.params[0].type==="RestElement"&&this.raiseRecoverable(n.params[0].start,"Setter cannot use rest params"),this.finishNode(e,"MethodDefinition")},l.parseClassField=function(e){return ce(e,"constructor")?this.raise(e.key.start,"Classes can't have a field named 'constructor'"):e.static&&ce(e,"prototype")&&this.raise(e.key.start,"Classes can't have a static field named 'prototype'"),this.eat(a.eq)?(this.enterScope(ee|ne),e.value=this.parseMaybeAssign(),this.exitScope()):e.value=null,this.semicolon(),this.finishNode(e,"PropertyDefinition")},l.parseClassStaticBlock=function(e){e.body=[];var t=this.labels;for(this.labels=[],this.enterScope(G|ne);this.type!==a.braceR;){var i=this.parseStatement(null);e.body.push(i)}return this.next(),this.exitScope(),this.labels=t,this.finishNode(e,"StaticBlock")},l.parseClassId=function(e,t){this.type===a.name?(e.id=this.parseIdent(),t?this.checkLValSimple(e.id,B,!1):this.strict&&this.reservedWordsStrictBind.test(e.id.name)&&this.raiseRecoverable(e.id.start,"Binding "+e.id.name+" in strict mode")):(t===!0&&this.unexpected(),e.id=null)},l.parseClassSuper=function(e){e.superClass=this.eat(a._extends)?this.parseExprSubscripts(null,!1):null},l.enterClassBody=function(){var e={declared:Object.create(null),used:[]};return this.privateNameStack.push(e),e.declared},l.exitClassBody=function(){var e=this.privateNameStack.pop(),t=e.declared,i=e.used;if(this.options.checkPrivateFields)for(var s=this.privateNameStack.length,r=s===0?null:this.privateNameStack[s-1],n=0;n<i.length;++n){var u=i[n];W(t,u.name)||(r?r.used.push(u):this.raiseRecoverable(u.start,"Private field '#"+u.name+"' must be declared in an enclosing class"))}};function Bt(e,t){var i=t.key.name,s=e[i],r="true";return t.type==="MethodDefinition"&&(t.kind==="get"||t.kind==="set")&&(r=(t.static?"s":"i")+t.kind),s==="iget"&&r==="iset"||s==="iset"&&r==="iget"||s==="sget"&&r==="sset"||s==="sset"&&r==="sget"?(e[i]="true",!1):s?!0:(e[i]=r,!1)}function ce(e,t){var i=e.computed,s=e.key;return!i&&(s.type==="Identifier"&&s.name===t||s.type==="Literal"&&s.value===t)}l.parseExportAllDeclaration=function(e,t){return this.options.ecmaVersion>=11&&(this.eatContextual("as")?(e.exported=this.parseModuleExportName(),this.checkExport(t,e.exported,this.lastTokStart)):e.exported=null),this.expectContextual("from"),this.type!==a.string&&this.unexpected(),e.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(e.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(e,"ExportAllDeclaration")},l.parseExport=function(e,t){if(this.next(),this.eat(a.star))return this.parseExportAllDeclaration(e,t);if(this.eat(a._default))return this.checkExport(t,"default",this.lastTokStart),e.declaration=this.parseExportDefaultDeclaration(),this.finishNode(e,"ExportDefaultDeclaration");if(this.shouldParseExportStatement())e.declaration=this.parseExportDeclaration(e),e.declaration.type==="VariableDeclaration"?this.checkVariableExport(t,e.declaration.declarations):this.checkExport(t,e.declaration.id,e.declaration.id.start),e.specifiers=[],e.source=null,this.options.ecmaVersion>=16&&(e.attributes=[]);else{if(e.declaration=null,e.specifiers=this.parseExportSpecifiers(t),this.eatContextual("from"))this.type!==a.string&&this.unexpected(),e.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(e.attributes=this.parseWithClause());else{for(var i=0,s=e.specifiers;i<s.length;i+=1){var r=s[i];this.checkUnreserved(r.local),this.checkLocalExport(r.local),r.local.type==="Literal"&&this.raise(r.local.start,"A string literal cannot be used as an exported binding without `from`.")}e.source=null,this.options.ecmaVersion>=16&&(e.attributes=[])}this.semicolon()}return this.finishNode(e,"ExportNamedDeclaration")},l.parseExportDeclaration=function(e){return this.parseStatement(null)},l.parseExportDefaultDeclaration=function(){var e;if(this.type===a._function||(e=this.isAsyncFunction())){var t=this.startNode();return this.next(),e&&this.next(),this.parseFunction(t,te|Qe,!1,e)}else if(this.type===a._class){var i=this.startNode();return this.parseClass(i,"nullableID")}else{var s=this.parseMaybeAssign();return this.semicolon(),s}},l.checkExport=function(e,t,i){e&&(typeof t!="string"&&(t=t.type==="Identifier"?t.name:t.value),W(e,t)&&this.raiseRecoverable(i,"Duplicate export '"+t+"'"),e[t]=!0)},l.checkPatternExport=function(e,t){var i=t.type;if(i==="Identifier")this.checkExport(e,t,t.start);else if(i==="ObjectPattern")for(var s=0,r=t.properties;s<r.length;s+=1){var n=r[s];this.checkPatternExport(e,n)}else if(i==="ArrayPattern")for(var u=0,o=t.elements;u<o.length;u+=1){var h=o[u];h&&this.checkPatternExport(e,h)}else i==="Property"?this.checkPatternExport(e,t.value):i==="AssignmentPattern"?this.checkPatternExport(e,t.left):i==="RestElement"&&this.checkPatternExport(e,t.argument)},l.checkVariableExport=function(e,t){if(e)for(var i=0,s=t;i<s.length;i+=1){var r=s[i];this.checkPatternExport(e,r.id)}},l.shouldParseExportStatement=function(){return this.type.keyword==="var"||this.type.keyword==="const"||this.type.keyword==="class"||this.type.keyword==="function"||this.isLet()||this.isAsyncFunction()},l.parseExportSpecifier=function(e){var t=this.startNode();return t.local=this.parseModuleExportName(),t.exported=this.eatContextual("as")?this.parseModuleExportName():t.local,this.checkExport(e,t.exported,t.exported.start),this.finishNode(t,"ExportSpecifier")},l.parseExportSpecifiers=function(e){var t=[],i=!0;for(this.expect(a.braceL);!this.eat(a.braceR);){if(i)i=!1;else if(this.expect(a.comma),this.afterTrailingComma(a.braceR))break;t.push(this.parseExportSpecifier(e))}return t},l.parseImport=function(e){return this.next(),this.type===a.string?(e.specifiers=Ot,e.source=this.parseExprAtom()):(e.specifiers=this.parseImportSpecifiers(),this.expectContextual("from"),e.source=this.type===a.string?this.parseExprAtom():this.unexpected()),this.options.ecmaVersion>=16&&(e.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(e,"ImportDeclaration")},l.parseImportSpecifier=function(){var e=this.startNode();return e.imported=this.parseModuleExportName(),this.eatContextual("as")?e.local=this.parseIdent():(this.checkUnreserved(e.imported),e.local=e.imported),this.checkLValSimple(e.local,B),this.finishNode(e,"ImportSpecifier")},l.parseImportDefaultSpecifier=function(){var e=this.startNode();return e.local=this.parseIdent(),this.checkLValSimple(e.local,B),this.finishNode(e,"ImportDefaultSpecifier")},l.parseImportNamespaceSpecifier=function(){var e=this.startNode();return this.next(),this.expectContextual("as"),e.local=this.parseIdent(),this.checkLValSimple(e.local,B),this.finishNode(e,"ImportNamespaceSpecifier")},l.parseImportSpecifiers=function(){var e=[],t=!0;if(this.type===a.name&&(e.push(this.parseImportDefaultSpecifier()),!this.eat(a.comma)))return e;if(this.type===a.star)return e.push(this.parseImportNamespaceSpecifier()),e;for(this.expect(a.braceL);!this.eat(a.braceR);){if(t)t=!1;else if(this.expect(a.comma),this.afterTrailingComma(a.braceR))break;e.push(this.parseImportSpecifier())}return e},l.parseWithClause=function(){var e=[];if(!this.eat(a._with))return e;this.expect(a.braceL);for(var t={},i=!0;!this.eat(a.braceR);){if(i)i=!1;else if(this.expect(a.comma),this.afterTrailingComma(a.braceR))break;var s=this.parseImportAttribute(),r=s.key.type==="Identifier"?s.key.name:s.key.value;W(t,r)&&this.raiseRecoverable(s.key.start,"Duplicate attribute key '"+r+"'"),t[r]=!0,e.push(s)}return e},l.parseImportAttribute=function(){var e=this.startNode();return e.key=this.type===a.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never"),this.expect(a.colon),this.type!==a.string&&this.unexpected(),e.value=this.parseExprAtom(),this.finishNode(e,"ImportAttribute")},l.parseModuleExportName=function(){if(this.options.ecmaVersion>=13&&this.type===a.string){var e=this.parseLiteral(this.value);return Pt.test(e.value)&&this.raise(e.start,"An export name cannot include a lone surrogate."),e}return this.parseIdent(!0)},l.adaptDirectivePrologue=function(e){for(var t=0;t<e.length&&this.isDirectiveCandidate(e[t]);++t)e[t].directive=e[t].expression.raw.slice(1,-1)},l.isDirectiveCandidate=function(e){return this.options.ecmaVersion>=5&&e.type==="ExpressionStatement"&&e.expression.type==="Literal"&&typeof e.expression.value=="string"&&(this.input[e.start]==='"'||this.input[e.start]==="'")};var P=C.prototype;P.toAssignable=function(e,t,i){if(this.options.ecmaVersion>=6&&e)switch(e.type){case"Identifier":this.inAsync&&e.name==="await"&&this.raise(e.start,"Cannot use 'await' as identifier inside an async function");break;case"ObjectPattern":case"ArrayPattern":case"AssignmentPattern":case"RestElement":break;case"ObjectExpression":e.type="ObjectPattern",i&&this.checkPatternErrors(i,!0);for(var s=0,r=e.properties;s<r.length;s+=1){var n=r[s];this.toAssignable(n,t),n.type==="RestElement"&&(n.argument.type==="ArrayPattern"||n.argument.type==="ObjectPattern")&&this.raise(n.argument.start,"Unexpected token")}break;case"Property":e.kind!=="init"&&this.raise(e.key.start,"Object pattern can't contain getter or setter"),this.toAssignable(e.value,t);break;case"ArrayExpression":e.type="ArrayPattern",i&&this.checkPatternErrors(i,!0),this.toAssignableList(e.elements,t);break;case"SpreadElement":e.type="RestElement",this.toAssignable(e.argument,t),e.argument.type==="AssignmentPattern"&&this.raise(e.argument.start,"Rest elements cannot have a default value");break;case"AssignmentExpression":e.operator!=="="&&this.raise(e.left.end,"Only '=' operator can be used for specifying default value."),e.type="AssignmentPattern",delete e.operator,this.toAssignable(e.left,t);break;case"ParenthesizedExpression":this.toAssignable(e.expression,t,i);break;case"ChainExpression":this.raiseRecoverable(e.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":if(!t)break;default:this.raise(e.start,"Assigning to rvalue")}else i&&this.checkPatternErrors(i,!0);return e},P.toAssignableList=function(e,t){for(var i=e.length,s=0;s<i;s++){var r=e[s];r&&this.toAssignable(r,t)}if(i){var n=e[i-1];this.options.ecmaVersion===6&&t&&n&&n.type==="RestElement"&&n.argument.type!=="Identifier"&&this.unexpected(n.argument.start)}return e},P.parseSpread=function(e){var t=this.startNode();return this.next(),t.argument=this.parseMaybeAssign(!1,e),this.finishNode(t,"SpreadElement")},P.parseRestBinding=function(){var e=this.startNode();return this.next(),this.options.ecmaVersion===6&&this.type!==a.name&&this.unexpected(),e.argument=this.parseBindingAtom(),this.finishNode(e,"RestElement")},P.parseBindingAtom=function(){if(this.options.ecmaVersion>=6)switch(this.type){case a.bracketL:var e=this.startNode();return this.next(),e.elements=this.parseBindingList(a.bracketR,!0,!0),this.finishNode(e,"ArrayPattern");case a.braceL:return this.parseObj(!0)}return this.parseIdent()},P.parseBindingList=function(e,t,i,s){for(var r=[],n=!0;!this.eat(e);)if(n?n=!1:this.expect(a.comma),t&&this.type===a.comma)r.push(null);else{if(i&&this.afterTrailingComma(e))break;if(this.type===a.ellipsis){var u=this.parseRestBinding();this.parseBindingListItem(u),r.push(u),this.type===a.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.expect(e);break}else r.push(this.parseAssignableListItem(s))}return r},P.parseAssignableListItem=function(e){var t=this.parseMaybeDefault(this.start,this.startLoc);return this.parseBindingListItem(t),t},P.parseBindingListItem=function(e){return e},P.parseMaybeDefault=function(e,t,i){if(i=i||this.parseBindingAtom(),this.options.ecmaVersion<6||!this.eat(a.eq))return i;var s=this.startNodeAt(e,t);return s.left=i,s.right=this.parseMaybeAssign(),this.finishNode(s,"AssignmentPattern")},P.checkLValSimple=function(e,t,i){t===void 0&&(t=oe);var s=t!==oe;switch(e.type){case"Identifier":this.strict&&this.reservedWordsStrictBind.test(e.name)&&this.raiseRecoverable(e.start,(s?"Binding ":"Assigning to ")+e.name+" in strict mode"),s&&(t===B&&e.name==="let"&&this.raiseRecoverable(e.start,"let is disallowed as a lexically bound name"),i&&(W(i,e.name)&&this.raiseRecoverable(e.start,"Argument name clash"),i[e.name]=!0),t!==Ke&&this.declareName(e.name,t,e.start));break;case"ChainExpression":this.raiseRecoverable(e.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":s&&this.raiseRecoverable(e.start,"Binding member expression");break;case"ParenthesizedExpression":return s&&this.raiseRecoverable(e.start,"Binding parenthesized expression"),this.checkLValSimple(e.expression,t,i);default:this.raise(e.start,(s?"Binding":"Assigning to")+" rvalue")}},P.checkLValPattern=function(e,t,i){switch(t===void 0&&(t=oe),e.type){case"ObjectPattern":for(var s=0,r=e.properties;s<r.length;s+=1){var n=r[s];this.checkLValInnerPattern(n,t,i)}break;case"ArrayPattern":for(var u=0,o=e.elements;u<o.length;u+=1){var h=o[u];h&&this.checkLValInnerPattern(h,t,i)}break;default:this.checkLValSimple(e,t,i)}},P.checkLValInnerPattern=function(e,t,i){switch(t===void 0&&(t=oe),e.type){case"Property":this.checkLValInnerPattern(e.value,t,i);break;case"AssignmentPattern":this.checkLValPattern(e.left,t,i);break;case"RestElement":this.checkLValPattern(e.argument,t,i);break;default:this.checkLValPattern(e,t,i)}};var N=function(t,i,s,r,n){this.token=t,this.isExpr=!!i,this.preserveSpace=!!s,this.override=r,this.generator=!!n},b={b_stat:new N("{",!1),b_expr:new N("{",!0),b_tmpl:new N("${",!1),p_stat:new N("(",!1),p_expr:new N("(",!0),q_tmpl:new N("`",!0,!0,function(e){return e.tryReadTemplateToken()}),f_stat:new N("function",!1),f_expr:new N("function",!0),f_expr_gen:new N("function",!0,!1,null,!0),f_gen:new N("function",!1,!1,null,!0)},z=C.prototype;z.initialContext=function(){return[b.b_stat]},z.curContext=function(){return this.context[this.context.length-1]},z.braceIsBlock=function(e){var t=this.curContext();return t===b.f_expr||t===b.f_stat?!0:e===a.colon&&(t===b.b_stat||t===b.b_expr)?!t.isExpr:e===a._return||e===a.name&&this.exprAllowed?k.test(this.input.slice(this.lastTokEnd,this.start)):e===a._else||e===a.semi||e===a.eof||e===a.parenR||e===a.arrow?!0:e===a.braceL?t===b.b_stat:e===a._var||e===a._const||e===a.name?!1:!this.exprAllowed},z.inGeneratorContext=function(){for(var e=this.context.length-1;e>=1;e--){var t=this.context[e];if(t.token==="function")return t.generator}return!1},z.updateContext=function(e){var t,i=this.type;i.keyword&&(e===a.dot||e===a.questionDot)?this.exprAllowed=!1:(t=i.updateContext)?t.call(this,e):this.exprAllowed=i.beforeExpr},z.overrideContext=function(e){this.curContext()!==e&&(this.context[this.context.length-1]=e)},a.parenR.updateContext=a.braceR.updateContext=function(){if(this.context.length===1){this.exprAllowed=!0;return}var e=this.context.pop();e===b.b_stat&&this.curContext().token==="function"&&(e=this.context.pop()),this.exprAllowed=!e.isExpr},a.braceL.updateContext=function(e){this.context.push(this.braceIsBlock(e)?b.b_stat:b.b_expr),this.exprAllowed=!0},a.dollarBraceL.updateContext=function(){this.context.push(b.b_tmpl),this.exprAllowed=!0},a.parenL.updateContext=function(e){var t=e===a._if||e===a._for||e===a._with||e===a._while;this.context.push(t?b.p_stat:b.p_expr),this.exprAllowed=!0},a.incDec.updateContext=function(){},a._function.updateContext=a._class.updateContext=function(e){e.beforeExpr&&e!==a._else&&!(e===a.semi&&this.curContext()!==b.p_stat)&&!(e===a._return&&k.test(this.input.slice(this.lastTokEnd,this.start)))&&!((e===a.colon||e===a.braceL)&&this.curContext()===b.b_stat)?this.context.push(b.f_expr):this.context.push(b.f_stat),this.exprAllowed=!1},a.colon.updateContext=function(){this.curContext().token==="function"&&this.context.pop(),this.exprAllowed=!0},a.backQuote.updateContext=function(){this.curContext()===b.q_tmpl?this.context.pop():this.context.push(b.q_tmpl),this.exprAllowed=!1},a.star.updateContext=function(e){if(e===a._function){var t=this.context.length-1;this.context[t]===b.f_expr?this.context[t]=b.f_expr_gen:this.context[t]=b.f_gen}this.exprAllowed=!0},a.name.updateContext=function(e){var t=!1;this.options.ecmaVersion>=6&&e!==a.dot&&e!==a.questionDot&&(this.value==="of"&&!this.exprAllowed||this.value==="yield"&&this.inGeneratorContext())&&(t=!0),this.exprAllowed=t};var p=C.prototype;p.checkPropClash=function(e,t,i){if(!(this.options.ecmaVersion>=9&&e.type==="SpreadElement")&&!(this.options.ecmaVersion>=6&&(e.computed||e.method||e.shorthand))){var s=e.key,r;switch(s.type){case"Identifier":r=s.name;break;case"Literal":r=String(s.value);break;default:return}var n=e.kind;if(this.options.ecmaVersion>=6){r==="__proto__"&&n==="init"&&(t.proto&&(i?i.doubleProto<0&&(i.doubleProto=s.start):this.raiseRecoverable(s.start,"Redefinition of __proto__ property")),t.proto=!0);return}r="$"+r;var u=t[r];if(u){var o;n==="init"?o=this.strict&&u.init||u.get||u.set:o=u.init||u[n],o&&this.raiseRecoverable(s.start,"Redefinition of property")}else u=t[r]={init:!1,get:!1,set:!1};u[n]=!0}},p.parseExpression=function(e,t){var i=this;return this.catchStackOverflow(function(){var s=i.start,r=i.startLoc,n=i.parseMaybeAssign(e,t);if(i.type===a.comma){var u=i.startNodeAt(s,r);for(u.expressions=[n];i.eat(a.comma);)u.expressions.push(i.parseMaybeAssign(e,t));return i.finishNode(u,"SequenceExpression")}return n})},p.parseMaybeAssign=function(e,t,i){if(this.isContextual("yield")){if(this.inGenerator)return this.parseYield(e);this.exprAllowed=!1}var s=!1,r=-1,n=-1,u=-1;t?(r=t.parenthesizedAssign,n=t.trailingComma,u=t.doubleProto,t.parenthesizedAssign=t.trailingComma=-1):(t=new he,s=!0);var o=this.start,h=this.startLoc;(this.type===a.parenL||this.type===a.name)&&(this.potentialArrowAt=this.start,this.potentialArrowInForAwait=e==="await");var f=this.parseMaybeConditional(e,t);if(i&&(f=i.call(this,f,o,h)),this.type.isAssign){var d=this.startNodeAt(o,h);return d.operator=this.value,this.type===a.eq&&(f=this.toAssignable(f,!1,t)),s||(t.parenthesizedAssign=t.trailingComma=-1,t.shorthandAssign>=f.start&&(t.shorthandAssign=-1),t.doubleProto>=f.start&&(t.doubleProto=-1)),this.type===a.eq?this.checkLValPattern(f):this.checkLValSimple(f),d.left=f,this.next(),d.right=this.parseMaybeAssign(e),u>-1&&(t.doubleProto=u),n>-1&&(t.trailingComma=n),r>-1&&(t.parenthesizedAssign=r),this.finishNode(d,"AssignmentExpression")}else s&&this.checkExpressionErrors(t,!0);return r>-1&&(t.parenthesizedAssign=r),n>-1&&(t.trailingComma=n),f},p.parseMaybeConditional=function(e,t){var i=this.start,s=this.startLoc,r=this.parseExprOps(e,t);if(this.checkExpressionErrors(t))return r;if(!(r.type==="ArrowFunctionExpression"&&r.start===i)&&this.eat(a.question)){var n=this.startNodeAt(i,s);return n.test=r,n.consequent=this.parseMaybeAssign(),this.expect(a.colon),n.alternate=this.parseMaybeAssign(e),this.finishNode(n,"ConditionalExpression")}return r},p.parseExprOps=function(e,t){var i=this.start,s=this.startLoc,r=this.parseMaybeUnary(t,!1,!1,e);return this.checkExpressionErrors(t)||r.start===i&&r.type==="ArrowFunctionExpression"?r:this.parseExprOp(r,i,s,-1,e)},p.parseExprOp=function(e,t,i,s,r){var n=this.type.binop;if(n!=null&&(!r||this.type!==a._in)&&n>s){var u=this.type===a.logicalOR||this.type===a.logicalAND,o=this.type===a.coalesce;o&&(n=a.logicalAND.binop);var h=this.value;this.next();var f=this.start,d=this.startLoc,y=this.parseExprOp(this.parseMaybeUnary(null,!1,!1,r),f,d,n,r),_=this.buildBinary(t,i,e,y,h,u||o);return(u&&this.type===a.coalesce||o&&(this.type===a.logicalOR||this.type===a.logicalAND))&&this.raiseRecoverable(this.start,"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"),this.parseExprOp(_,t,i,s,r)}return e},p.buildBinary=function(e,t,i,s,r,n){s.type==="PrivateIdentifier"&&this.raise(s.start,"Private identifier can only be left side of binary expression");var u=this.startNodeAt(e,t);return u.left=i,u.operator=r,u.right=s,this.finishNode(u,n?"LogicalExpression":"BinaryExpression")},p.parseMaybeUnary=function(e,t,i,s){var r=this.start,n=this.startLoc,u;if(this.isContextual("await")&&this.canAwait)u=this.parseAwait(s),t=!0;else if(this.type.prefix){var o=this.startNode(),h=this.type===a.incDec;o.operator=this.value,o.prefix=!0,this.next(),o.argument=this.parseMaybeUnary(null,!0,h,s),this.checkExpressionErrors(e,!0),h?this.checkLValSimple(o.argument):this.strict&&o.operator==="delete"&&Ye(o.argument)?this.raiseRecoverable(o.start,"Deleting local variable in strict mode"):o.operator==="delete"&&Ie(o.argument)?this.raiseRecoverable(o.start,"Private fields can not be deleted"):t=!0,u=this.finishNode(o,h?"UpdateExpression":"UnaryExpression")}else if(!t&&this.type===a.privateId)(s||this.privateNameStack.length===0)&&this.options.checkPrivateFields&&this.unexpected(),u=this.parsePrivateIdent(),this.type!==a._in&&this.unexpected();else{if(u=this.parseExprSubscripts(e,s),this.checkExpressionErrors(e))return u;for(;this.type.postfix&&!this.canInsertSemicolon();){var f=this.startNodeAt(r,n);f.operator=this.value,f.prefix=!1,f.argument=u,this.checkLValSimple(u),this.next(),u=this.finishNode(f,"UpdateExpression")}}if(!i&&!(u.type==="ArrowFunctionExpression"&&u.start===r)&&this.eat(a.starstar))if(t)this.unexpected(this.lastTokStart);else return this.buildBinary(r,n,u,this.parseMaybeUnary(null,!1,!1,s),"**",!1);else return u};function Ye(e){return e.type==="Identifier"||e.type==="ParenthesizedExpression"&&Ye(e.expression)}function Ie(e){return e.type==="MemberExpression"&&e.property.type==="PrivateIdentifier"||e.type==="ChainExpression"&&Ie(e.expression)||e.type==="ParenthesizedExpression"&&Ie(e.expression)}p.parseExprSubscripts=function(e,t){var i=this.start,s=this.startLoc,r=-1,n=-1;e&&(r=e.doubleProto,n=e.shorthandAssign,e.doubleProto=e.shorthandAssign=-1);var u=this.parseExprAtom(e,t);if(u.type==="ArrowFunctionExpression"&&this.input.slice(this.lastTokStart,this.lastTokEnd)!==")")return u;var o=this.parseSubscripts(u,i,s,!1,t);return e&&(o.end>u.end&&(this.checkExpressionErrors(e,!0),e.parenthesizedAssign>=o.start&&(e.parenthesizedAssign=-1),e.parenthesizedBind>=o.start&&(e.parenthesizedBind=-1),e.trailingComma>=o.start&&(e.trailingComma=-1)),r>-1&&(e.doubleProto=r),n>-1&&(e.shorthandAssign=n)),o},p.parseSubscripts=function(e,t,i,s,r){for(var n=this.options.ecmaVersion>=8&&e.type==="Identifier"&&e.name==="async"&&this.lastTokEnd===e.end&&!this.canInsertSemicolon()&&e.end-e.start===5&&this.potentialArrowAt===e.start,u=!1;;){var o=this.parseSubscript(e,t,i,s,n,u,r);if(o.optional&&(u=!0),o.end===e.end||o.type==="ArrowFunctionExpression"){if(u){var h=this.startNodeAt(t,i);h.expression=o,o=this.finishNode(h,"ChainExpression")}return o}e=o,n=!1}},p.shouldParseAsyncArrow=function(){return!this.canInsertSemicolon()&&this.eat(a.arrow)},p.parseSubscriptAsyncArrow=function(e,t,i,s){return this.parseArrowExpression(this.startNodeAt(e,t),i,!0,s)},p.parseSubscript=function(e,t,i,s,r,n,u){var o=this.options.ecmaVersion>=11,h=o&&this.eat(a.questionDot);s&&h&&this.raise(this.lastTokStart,"Optional chaining cannot appear in the callee of new expressions");var f=this.eat(a.bracketL);if(f||h&&this.type!==a.parenL&&this.type!==a.backQuote||this.eat(a.dot)){var d=this.startNodeAt(t,i);d.object=e,f?(d.property=this.parseExpression(),this.expect(a.bracketR)):this.type===a.privateId&&e.type!=="Super"?d.property=this.parsePrivateIdent():d.property=this.parseIdent(this.options.allowReserved!=="never"),d.computed=!!f,o&&(d.optional=h),e=this.finishNode(d,"MemberExpression")}else if(!s&&this.eat(a.parenL)){var y=new he,_=this.yieldPos,ae=this.awaitPos,K=this.awaitIdentPos;this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0;var de=this.parseExprList(a.parenR,this.options.ecmaVersion>=8,!1,y);if(r&&!h&&this.shouldParseAsyncArrow())return this.checkPatternErrors(y,!1),this.checkYieldAwaitInDefaultParams(),this.awaitIdentPos>0&&this.raise(this.awaitIdentPos,"Cannot use 'await' as identifier inside an async function"),this.yieldPos=_,this.awaitPos=ae,this.awaitIdentPos=K,this.parseSubscriptAsyncArrow(t,i,de,u);this.checkExpressionErrors(y,!0),this.yieldPos=_||this.yieldPos,this.awaitPos=ae||this.awaitPos,this.awaitIdentPos=K||this.awaitIdentPos;var Q=this.startNodeAt(t,i);Q.callee=e,Q.arguments=de,o&&(Q.optional=h),e=this.finishNode(Q,"CallExpression")}else if(this.type===a.backQuote){(h||n)&&this.raise(this.start,"Optional chaining cannot appear in the tag of tagged template expressions");var Y=this.startNodeAt(t,i);Y.tag=e,Y.quasi=this.parseTemplate({isTagged:!0}),e=this.finishNode(Y,"TaggedTemplateExpression")}return e},p.parseExprAtom=function(e,t,i){this.type===a.slash&&this.readRegexp();var s,r=this.potentialArrowAt===this.start;switch(this.type){case a._super:return this.allowSuper||this.raise(this.start,"'super' keyword outside a method"),s=this.startNode(),this.next(),this.type===a.parenL&&!this.allowDirectSuper&&this.raise(s.start,"super() call outside constructor of a subclass"),this.type!==a.dot&&this.type!==a.bracketL&&this.type!==a.parenL&&this.unexpected(),this.finishNode(s,"Super");case a._this:return s=this.startNode(),this.next(),this.finishNode(s,"ThisExpression");case a.name:var n=this.start,u=this.startLoc,o=this.containsEsc,h=this.parseIdent(!1);if(this.options.ecmaVersion>=8&&!o&&h.name==="async"&&!this.canInsertSemicolon()&&this.type===a._function)return this.overrideContext(b.f_expr),this.next(),this.parseFunction(this.startNodeAt(n,u),0,!1,!0,t);if(r&&!this.canInsertSemicolon()){if(this.eat(a.arrow))return this.parseArrowExpression(this.startNodeAt(n,u),[h],!1,t);if(this.options.ecmaVersion>=8&&h.name==="async"&&this.type===a.name&&!o&&(!this.potentialArrowInForAwait||this.value!=="of"||this.containsEsc))return h=this.parseIdent(!1),(this.canInsertSemicolon()||!this.eat(a.arrow))&&this.unexpected(),this.parseArrowExpression(this.startNodeAt(n,u),[h],!0,t)}return h;case a.regexp:var f=this.value;return s=this.parseLiteral(f.value),s.regex={pattern:f.pattern,flags:f.flags},s;case a.num:case a.string:return this.parseLiteral(this.value);case a._null:case a._true:case a._false:return s=this.startNode(),s.value=this.type===a._null?null:this.type===a._true,s.raw=this.type.keyword,this.next(),this.finishNode(s,"Literal");case a.parenL:var d=this.start,y=this.parseParenAndDistinguishExpression(r,t);return e&&(e.parenthesizedAssign<0&&!this.isSimpleAssignTarget(y)&&(e.parenthesizedAssign=d),e.parenthesizedBind<0&&(e.parenthesizedBind=d)),y;case a.bracketL:return s=this.startNode(),this.next(),s.elements=this.parseExprList(a.bracketR,!0,!0,e),this.finishNode(s,"ArrayExpression");case a.braceL:return this.overrideContext(b.b_expr),this.parseObj(!1,e);case a._function:return s=this.startNode(),this.next(),this.parseFunction(s,0);case a._class:return this.parseClass(this.startNode(),!1);case a._new:return this.parseNew();case a.backQuote:return this.parseTemplate();case a._import:return this.options.ecmaVersion>=11?this.parseExprImport(i):this.unexpected();default:return this.parseExprAtomDefault()}},p.parseExprAtomDefault=function(){this.unexpected()},p.parseExprImport=function(e){var t=this.startNode();if(this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword import"),this.next(),this.type===a.parenL&&!e)return this.parseDynamicImport(t);if(this.type===a.dot){var i=this.startNodeAt(t.start,t.loc&&t.loc.start);return i.name="import",t.meta=this.finishNode(i,"Identifier"),this.parseImportMeta(t)}else this.unexpected()},p.parseDynamicImport=function(e){if(this.next(),e.source=this.parseMaybeAssign(),this.options.ecmaVersion>=16)this.eat(a.parenR)?e.options=null:(this.expect(a.comma),this.afterTrailingComma(a.parenR)?e.options=null:(e.options=this.parseMaybeAssign(),this.eat(a.parenR)||(this.expect(a.comma),this.afterTrailingComma(a.parenR)||this.unexpected())));else if(!this.eat(a.parenR)){var t=this.start;this.eat(a.comma)&&this.eat(a.parenR)?this.raiseRecoverable(t,"Trailing comma is not allowed in import()"):this.unexpected(t)}return this.finishNode(e,"ImportExpression")},p.parseImportMeta=function(e){this.next();var t=this.containsEsc;return e.property=this.parseIdent(!0),e.property.name!=="meta"&&this.raiseRecoverable(e.property.start,"The only valid meta property for import is 'import.meta'"),t&&this.raiseRecoverable(e.start,"'import.meta' must not contain escaped characters"),this.options.sourceType!=="module"&&!this.options.allowImportExportEverywhere&&this.raiseRecoverable(e.start,"Cannot use 'import.meta' outside a module"),this.finishNode(e,"MetaProperty")},p.parseLiteral=function(e){var t=this.startNode();return t.value=e,t.raw=this.input.slice(this.start,this.end),t.raw.charCodeAt(t.raw.length-1)===110&&(t.bigint=t.value!=null?t.value.toString():t.raw.slice(0,-1).replace(/_/g,"")),this.next(),this.finishNode(t,"Literal")},p.parseParenExpression=function(){this.expect(a.parenL);var e=this.parseExpression();return this.expect(a.parenR),e},p.shouldParseArrow=function(e){return!this.canInsertSemicolon()},p.parseParenAndDistinguishExpression=function(e,t){var i=this.start,s=this.startLoc,r,n=this.options.ecmaVersion>=8;if(this.options.ecmaVersion>=6){this.next();var u=this.start,o=this.startLoc,h=[],f=!0,d=!1,y=new he,_=this.yieldPos,ae=this.awaitPos,K;for(this.yieldPos=0,this.awaitPos=0;this.type!==a.parenR;)if(f?f=!1:this.expect(a.comma),n&&this.afterTrailingComma(a.parenR,!0)){d=!0;break}else if(this.type===a.ellipsis){K=this.start,h.push(this.parseParenItem(this.parseRestBinding())),this.type===a.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element");break}else h.push(this.parseMaybeAssign(!1,y,this.parseParenItem));var de=this.lastTokEnd,Q=this.lastTokEndLoc;if(this.expect(a.parenR),e&&this.shouldParseArrow(h)&&this.eat(a.arrow))return this.checkPatternErrors(y,!1),this.checkYieldAwaitInDefaultParams(),this.yieldPos=_,this.awaitPos=ae,this.parseParenArrowList(i,s,h,t);(!h.length||d)&&this.unexpected(this.lastTokStart),K&&this.unexpected(K),this.checkExpressionErrors(y,!0),this.yieldPos=_||this.yieldPos,this.awaitPos=ae||this.awaitPos,h.length>1?(r=this.startNodeAt(u,o),r.expressions=h,this.finishNodeAt(r,"SequenceExpression",de,Q)):r=h[0]}else r=this.parseParenExpression();if(this.options.preserveParens){var Y=this.startNodeAt(i,s);return Y.expression=r,this.finishNode(Y,"ParenthesizedExpression")}else return r},p.parseParenItem=function(e){return e},p.parseParenArrowList=function(e,t,i,s){return this.parseArrowExpression(this.startNodeAt(e,t),i,!1,s)};var Ft=[];p.parseNew=function(){this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword new");var e=this.startNode();if(this.next(),this.options.ecmaVersion>=6&&this.type===a.dot){var t=this.startNodeAt(e.start,e.loc&&e.loc.start);t.name="new",e.meta=this.finishNode(t,"Identifier"),this.next();var i=this.containsEsc;return e.property=this.parseIdent(!0),e.property.name!=="target"&&this.raiseRecoverable(e.property.start,"The only valid meta property for new is 'new.target'"),i&&this.raiseRecoverable(e.start,"'new.target' must not contain escaped characters"),this.allowNewDotTarget||this.raiseRecoverable(e.start,"'new.target' can only be used in functions and class static block"),this.finishNode(e,"MetaProperty")}var s=this.start,r=this.startLoc;return e.callee=this.parseSubscripts(this.parseExprAtom(null,!1,!0),s,r,!0,!1),e.callee.type==="Super"&&this.raiseRecoverable(s,"Invalid use of 'super'"),this.eat(a.parenL)?e.arguments=this.parseExprList(a.parenR,this.options.ecmaVersion>=8,!1):e.arguments=Ft,this.finishNode(e,"NewExpression")},p.parseTemplateElement=function(e){var t=e.isTagged,i=this.startNode();return this.type===a.invalidTemplate?(t||this.raiseRecoverable(this.start,"Bad escape sequence in untagged template literal"),i.value={raw:this.value.replace(/\r\n?/g,`
`),cooked:null}):i.value={raw:this.input.slice(this.start,this.end).replace(/\r\n?/g,`
`),cooked:this.value},this.next(),i.tail=this.type===a.backQuote,this.finishNode(i,"TemplateElement")},p.parseTemplate=function(e){e===void 0&&(e={});var t=e.isTagged;t===void 0&&(t=!1);var i=this.startNode();this.next(),i.expressions=[];var s=this.parseTemplateElement({isTagged:t});for(i.quasis=[s];!s.tail;)this.type===a.eof&&this.raise(this.pos,"Unterminated template literal"),this.expect(a.dollarBraceL),i.expressions.push(this.parseExpression()),this.expect(a.braceR),i.quasis.push(s=this.parseTemplateElement({isTagged:t}));return this.next(),this.finishNode(i,"TemplateLiteral")},p.isAsyncProp=function(e){return!e.computed&&e.key.type==="Identifier"&&e.key.name==="async"&&(this.type===a.name||this.type===a.num||this.type===a.string||this.type===a.bracketL||this.type.keyword||this.options.ecmaVersion>=9&&this.type===a.star)&&!k.test(this.input.slice(this.lastTokEnd,this.start))},p.parseObj=function(e,t){var i=this.startNode(),s=!0,r={};for(i.properties=[],this.next();!this.eat(a.braceR);){if(s)s=!1;else if(this.expect(a.comma),this.options.ecmaVersion>=5&&this.afterTrailingComma(a.braceR))break;var n=this.parseProperty(e,t);e||this.checkPropClash(n,r,t),i.properties.push(n)}return this.finishNode(i,e?"ObjectPattern":"ObjectExpression")},p.parseProperty=function(e,t){var i=this.startNode(),s,r,n,u;if(this.options.ecmaVersion>=9&&this.eat(a.ellipsis))return e?(i.argument=this.parseIdent(!1),this.type===a.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.finishNode(i,"RestElement")):(i.argument=this.parseMaybeAssign(!1,t),this.type===a.comma&&t&&t.trailingComma<0&&(t.trailingComma=this.start),this.finishNode(i,"SpreadElement"));this.options.ecmaVersion>=6&&(i.method=!1,i.shorthand=!1,(e||t)&&(n=this.start,u=this.startLoc),e||(s=this.eat(a.star)));var o=this.containsEsc;return this.parsePropertyName(i),!e&&!o&&this.options.ecmaVersion>=8&&!s&&this.isAsyncProp(i)?(r=!0,s=this.options.ecmaVersion>=9&&this.eat(a.star),this.parsePropertyName(i)):r=!1,this.parsePropertyValue(i,e,s,r,n,u,t,o),this.finishNode(i,"Property")},p.parseGetterSetter=function(e){var t=e.key.name;this.parsePropertyName(e),e.value=this.parseMethod(!1),e.kind=t;var i=e.kind==="get"?0:1;if(e.value.params.length!==i){var s=e.value.start;e.kind==="get"?this.raiseRecoverable(s,"getter should have no params"):this.raiseRecoverable(s,"setter should have exactly one param")}else e.kind==="set"&&e.value.params[0].type==="RestElement"&&this.raiseRecoverable(e.value.params[0].start,"Setter cannot use rest params")},p.parsePropertyValue=function(e,t,i,s,r,n,u,o){(i||s)&&this.type===a.colon&&this.unexpected(),this.eat(a.colon)?(e.value=t?this.parseMaybeDefault(this.start,this.startLoc):this.parseMaybeAssign(!1,u),e.kind="init"):this.options.ecmaVersion>=6&&this.type===a.parenL?(t&&this.unexpected(),e.method=!0,e.value=this.parseMethod(i,s),e.kind="init"):!t&&!o&&this.options.ecmaVersion>=5&&!e.computed&&e.key.type==="Identifier"&&(e.key.name==="get"||e.key.name==="set")&&this.type!==a.comma&&this.type!==a.braceR&&this.type!==a.eq?((i||s)&&this.unexpected(),this.parseGetterSetter(e)):this.options.ecmaVersion>=6&&!e.computed&&e.key.type==="Identifier"?((i||s)&&this.unexpected(),this.checkUnreserved(e.key),e.key.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=r),t?e.value=this.parseMaybeDefault(r,n,this.copyNode(e.key)):this.type===a.eq&&u?(u.shorthandAssign<0&&(u.shorthandAssign=this.start),e.value=this.parseMaybeDefault(r,n,this.copyNode(e.key))):e.value=this.copyNode(e.key),e.kind="init",e.shorthand=!0):this.unexpected()},p.parsePropertyName=function(e){if(this.options.ecmaVersion>=6){if(this.eat(a.bracketL))return e.computed=!0,e.key=this.parseMaybeAssign(),this.expect(a.bracketR),e.key;e.computed=!1}return e.key=this.type===a.num||this.type===a.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never")},p.initFunction=function(e){e.id=null,this.options.ecmaVersion>=6&&(e.generator=e.expression=!1),this.options.ecmaVersion>=8&&(e.async=!1)},p.parseMethod=function(e,t,i){var s=this.startNode(),r=this.yieldPos,n=this.awaitPos,u=this.awaitIdentPos;return this.initFunction(s),this.options.ecmaVersion>=6&&(s.generator=e),this.options.ecmaVersion>=8&&(s.async=!!t),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(Se(t,s.generator)|ne|(i?Ge:0)),this.expect(a.parenL),s.params=this.parseBindingList(a.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams(),this.parseFunctionBody(s,!1,!0,!1),this.yieldPos=r,this.awaitPos=n,this.awaitIdentPos=u,this.finishNode(s,"FunctionExpression")},p.parseArrowExpression=function(e,t,i,s){var r=this.yieldPos,n=this.awaitPos,u=this.awaitIdentPos;return this.enterScope(Se(i,!1)|_e),this.initFunction(e),this.options.ecmaVersion>=8&&(e.async=!!i),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,e.params=this.toAssignableList(t,!0),this.parseFunctionBody(e,!0,!1,s),this.yieldPos=r,this.awaitPos=n,this.awaitIdentPos=u,this.finishNode(e,"ArrowFunctionExpression")},p.parseFunctionBody=function(e,t,i,s){var r=t&&this.type!==a.braceL,n=this.strict,u=!1;if(r)e.body=this.parseMaybeAssign(s),e.expression=!0,this.checkParams(e,!1);else{var o=this.options.ecmaVersion>=7&&!this.isSimpleParamList(e.params);(!n||o)&&(u=this.strictDirective(this.end),u&&o&&this.raiseRecoverable(e.start,"Illegal 'use strict' directive in function with non-simple parameter list"));var h=this.labels;this.labels=[],u&&(this.strict=!0),this.checkParams(e,!n&&!u&&!t&&!i&&this.isSimpleParamList(e.params)),this.strict&&e.id&&this.checkLValSimple(e.id,Ke),e.body=this.parseBlock(!1,void 0,u&&!n),e.expression=!1,this.adaptDirectivePrologue(e.body.body),this.labels=h}this.exitScope()},p.isSimpleParamList=function(e){for(var t=0,i=e;t<i.length;t+=1){var s=i[t];if(s.type!=="Identifier")return!1}return!0},p.checkParams=function(e,t){for(var i=Object.create(null),s=0,r=e.params;s<r.length;s+=1){var n=r[s];this.checkLValInnerPattern(n,ke,t?null:i)}},p.parseExprList=function(e,t,i,s){for(var r=[],n=!0;!this.eat(e);){if(n)n=!1;else if(this.expect(a.comma),t&&this.afterTrailingComma(e))break;var u=void 0;i&&this.type===a.comma?u=null:this.type===a.ellipsis?(u=this.parseSpread(s),s&&this.type===a.comma&&s.trailingComma<0&&(s.trailingComma=this.start)):u=this.parseMaybeAssign(!1,s),r.push(u)}return r},p.checkUnreserved=function(e){var t=e.start,i=e.end,s=e.name;this.inGenerator&&s==="yield"&&this.raiseRecoverable(t,"Cannot use 'yield' as identifier inside a generator"),this.inAsync&&s==="await"&&this.raiseRecoverable(t,"Cannot use 'await' as identifier inside an async function");var r=s==="arguments"&&!(t===this.statementStart&&this.type===a.colon);if(!(this.currentThisScope().flags&ue)&&r&&this.raiseRecoverable(t,"Cannot use 'arguments' in class field initializer"),this.inClassStaticBlock&&(r||s==="await")&&this.raise(t,"Cannot use "+s+" in class static initialization block"),this.keywords.test(s)&&this.raise(t,"Unexpected keyword '"+s+"'"),!(this.options.ecmaVersion<6&&this.input.slice(t,i).indexOf("\\")!==-1)){var n=this.strict?this.reservedWordsStrict:this.reservedWords;n.test(s)&&(!this.inAsync&&s==="await"&&this.raiseRecoverable(t,"Cannot use keyword 'await' outside an async function"),this.raiseRecoverable(t,"The keyword '"+s+"' is reserved"))}},p.parseIdent=function(e){var t=this.parseIdentNode();return this.next(!!e),this.finishNode(t,"Identifier"),e||(this.checkUnreserved(t),t.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=t.start)),t},p.parseIdentNode=function(){var e=this.startNode();return this.type===a.name?e.name=this.value:this.type.keyword?(e.name=this.type.keyword,(e.name==="class"||e.name==="function")&&!(this.lastTokEnd===this.lastTokStart+1&&this.input.charCodeAt(this.lastTokStart)===46||this.lastTokEnd===this.lastTokStart+2&&this.input.slice(this.lastTokStart,this.lastTokEnd)==="?.")&&this.context.pop(),this.type=a.name):this.unexpected(),e},p.parsePrivateIdent=function(){var e=this.startNode();return this.type===a.privateId?e.name=this.value:this.unexpected(),this.next(),this.finishNode(e,"PrivateIdentifier"),this.options.checkPrivateFields&&(this.privateNameStack.length===0?this.raise(e.start,"Private field '#"+e.name+"' must be declared in an enclosing class"):this.privateNameStack[this.privateNameStack.length-1].used.push(e)),e},p.parseYield=function(e){this.yieldPos||(this.yieldPos=this.start);var t=this.startNode();return this.next(),this.type===a.semi||this.canInsertSemicolon()||this.type!==a.star&&!this.type.startsExpr?(t.delegate=!1,t.argument=null):(t.delegate=this.eat(a.star),t.argument=this.parseMaybeAssign(e)),this.finishNode(t,"YieldExpression")},p.parseAwait=function(e){this.awaitPos||(this.awaitPos=this.start);var t=this.startNode();return this.next(),t.argument=this.parseMaybeUnary(null,!0,!1,e),this.finishNode(t,"AwaitExpression")};var le=C.prototype;le.raise=function(e,t){var i=ye(this.input,e);t+=" ("+i.line+":"+i.column+")",this.sourceFile&&(t+=" in "+this.sourceFile);var s=new SyntaxError(t);throw s.pos=e,s.loc=i,s.raisedAt=this.pos,s},le.raiseRecoverable=le.raise,le.curPosition=function(){if(this.options.locations)return new H(this.curLine,this.pos-this.lineStart)};var M=C.prototype,Dt=function(t){this.flags=t,this.var=[],this.lexical=[],this.functions=[]};M.enterScope=function(e){this.scopeStack.push(new Dt(e))},M.exitScope=function(){this.scopeStack.pop()},M.treatFunctionsAsVarInScope=function(e){return e.flags&j||!this.inModule&&e.flags&q},M.declareName=function(e,t,i){var s=!1;if(t===B){var r=this.currentScope();s=r.lexical.indexOf(e)>-1||r.functions.indexOf(e)>-1||r.var.indexOf(e)>-1,r.lexical.push(e),this.inModule&&r.flags&q&&delete this.undefinedExports[e]}else if(t===ze){var n=this.currentScope();n.lexical.push(e)}else if(t===He){var u=this.currentScope();this.treatFunctionsAsVar?s=u.lexical.indexOf(e)>-1:s=u.lexical.indexOf(e)>-1||u.var.indexOf(e)>-1,u.functions.push(e)}else for(var o=this.scopeStack.length-1;o>=0;--o){var h=this.scopeStack[o];if(h.lexical.indexOf(e)>-1&&!(h.flags&je&&h.lexical[0]===e)||!this.treatFunctionsAsVarInScope(h)&&h.functions.indexOf(e)>-1){s=!0;break}if(h.var.push(e),this.inModule&&h.flags&q&&delete this.undefinedExports[e],h.flags&ue)break}s&&this.raiseRecoverable(i,"Identifier '"+e+"' has already been declared")},M.checkLocalExport=function(e){this.scopeStack[0].lexical.indexOf(e.name)===-1&&this.scopeStack[0].var.indexOf(e.name)===-1&&(this.undefinedExports[e.name]=e)},M.currentScope=function(){return this.scopeStack[this.scopeStack.length-1]},M.currentVarScope=function(){for(var e=this.scopeStack.length-1;;e--){var t=this.scopeStack[e];if(t.flags&(ue|ee|G))return t}},M.currentThisScope=function(){for(var e=this.scopeStack.length-1;;e--){var t=this.scopeStack[e];if(t.flags&(ue|ee|G)&&!(t.flags&_e))return t}};var ie=function(t,i,s){this.type="",this.start=i,this.end=0,t.options.locations&&(this.loc=new $(t,s)),t.options.directSourceFile&&(this.sourceFile=t.options.directSourceFile),t.options.ranges&&(this.range=[i,0])},se=C.prototype;se.startNode=function(){return new ie(this,this.start,this.startLoc)},se.startNodeAt=function(e,t){return new ie(this,e,t)};function Xe(e,t,i,s){return e.type=t,e.end=i,this.options.locations&&(e.loc.end=s),this.options.ranges&&(e.range[1]=i),e}se.finishNode=function(e,t){return Xe.call(this,e,t,this.lastTokEnd,this.lastTokEndLoc)},se.finishNodeAt=function(e,t,i,s){return Xe.call(this,e,t,i,s)},se.copyNode=function(e){var t=new ie(this,e.start,this.startLoc);for(var i in e)t[i]=e[i];return t};var Mt="Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz",Ze="ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS",Je=Ze+" Extended_Pictographic",$e=Je,et=$e+" EBase EComp EMod EPres ExtPict",tt=et,Ut=tt,qt={9:Ze,10:Je,11:$e,12:et,13:tt,14:Ut},jt="Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji",Gt={9:"",10:"",11:"",12:"",13:"",14:jt},it="Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu",st="Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb",at=st+" Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd",rt=at+" Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho",nt=rt+" Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi",ut=nt+" Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith",Wt=ut+" "+Mt,Ht={9:st,10:at,11:rt,12:nt,13:ut,14:Wt},ot={};function zt(e){var t=ot[e]={binary:D(qt[e]+" "+it),binaryOfStrings:D(Gt[e]),nonBinary:{General_Category:D(it),Script:D(Ht[e])}};t.nonBinary.Script_Extensions=t.nonBinary.Script,t.nonBinary.gc=t.nonBinary.General_Category,t.nonBinary.sc=t.nonBinary.Script,t.nonBinary.scx=t.nonBinary.Script_Extensions}for(var Ee=0,ht=[9,10,11,12,13,14];Ee<ht.length;Ee+=1){var Kt=ht[Ee];zt(Kt)}var c=C.prototype,Pe=function(t,i){this.parent=t,this.mark=null};Pe.prototype.separatedFrom=function(t){for(var i=this;i;i=i.parent)i.mark=this;for(var s=t;s;s=s.parent)if(s.mark===this)return s!==t&&s!==this;return t!==this};var R=function(t){this.parser=t,this.validFlags="gim"+(t.options.ecmaVersion>=6?"uy":"")+(t.options.ecmaVersion>=9?"s":"")+(t.options.ecmaVersion>=13?"d":"")+(t.options.ecmaVersion>=15?"v":""),this.unicodeProperties=ot[t.options.ecmaVersion>=14?14:t.options.ecmaVersion],this.source="",this.flags="",this.start=0,this.switchU=!1,this.switchV=!1,this.switchN=!1,this.pos=0,this.lastIntValue=0,this.lastStringValue="",this.lastAssertionIsQuantifiable=!1,this.numCapturingParens=0,this.maxBackReference=0,this.groupNames=Object.create(null),this.backReferenceNames=[],this.branchID=null};R.prototype.reset=function(t,i,s){var r=s.indexOf("v")!==-1,n=s.indexOf("u")!==-1;this.start=t|0,this.source=i+"",this.flags=s,r&&this.parser.options.ecmaVersion>=15?(this.switchU=!0,this.switchV=!0,this.switchN=!0):(this.switchU=n&&this.parser.options.ecmaVersion>=6,this.switchV=!1,this.switchN=n&&this.parser.options.ecmaVersion>=9)},R.prototype.raise=function(t){this.parser.raiseRecoverable(this.start,"Invalid regular expression: /"+this.source+"/: "+t)},R.prototype.at=function(t,i){i===void 0&&(i=!1);var s=this.source,r=s.length;if(t>=r)return-1;var n=s.charCodeAt(t);if(!(i||this.switchU)||n<=55295||n>=57344||t+1>=r)return n;var u=s.charCodeAt(t+1);return u>=56320&&u<=57343?(n<<10)+u-56613888:n},R.prototype.nextIndex=function(t,i){i===void 0&&(i=!1);var s=this.source,r=s.length;if(t>=r)return r;var n=s.charCodeAt(t),u;return!(i||this.switchU)||n<=55295||n>=57344||t+1>=r||(u=s.charCodeAt(t+1))<56320||u>57343?t+1:t+2},R.prototype.current=function(t){return t===void 0&&(t=!1),this.at(this.pos,t)},R.prototype.lookahead=function(t){return t===void 0&&(t=!1),this.at(this.nextIndex(this.pos,t),t)},R.prototype.advance=function(t){t===void 0&&(t=!1),this.pos=this.nextIndex(this.pos,t)},R.prototype.eat=function(t,i){return i===void 0&&(i=!1),this.current(i)===t?(this.advance(i),!0):!1},R.prototype.eatChars=function(t,i){i===void 0&&(i=!1);for(var s=this.pos,r=0,n=t;r<n.length;r+=1){var u=n[r],o=this.at(s,i);if(o===-1||o!==u)return!1;s=this.nextIndex(s,i)}return this.pos=s,!0},c.validateRegExpFlags=function(e){for(var t=e.validFlags,i=e.flags,s=!1,r=!1,n=0;n<i.length;n++){var u=i.charAt(n);t.indexOf(u)===-1&&this.raise(e.start,"Invalid regular expression flag"),i.indexOf(u,n+1)>-1&&this.raise(e.start,"Duplicate regular expression flag"),u==="u"&&(s=!0),u==="v"&&(r=!0)}this.options.ecmaVersion>=15&&s&&r&&this.raise(e.start,"Invalid regular expression flag")};function Qt(e){for(var t in e)return!0;return!1}c.validateRegExpPattern=function(e){this.regexp_pattern(e),!e.switchN&&this.options.ecmaVersion>=9&&Qt(e.groupNames)&&(e.switchN=!0,this.regexp_pattern(e))},c.regexp_pattern=function(e){e.pos=0,e.lastIntValue=0,e.lastStringValue="",e.lastAssertionIsQuantifiable=!1,e.numCapturingParens=0,e.maxBackReference=0,e.groupNames=Object.create(null),e.backReferenceNames.length=0,e.branchID=null,this.regexp_disjunction(e),e.pos!==e.source.length&&(e.eat(41)&&e.raise("Unmatched ')'"),(e.eat(93)||e.eat(125))&&e.raise("Lone quantifier brackets")),e.maxBackReference>e.numCapturingParens&&e.raise("Invalid escape");for(var t=0,i=e.backReferenceNames;t<i.length;t+=1){var s=i[t];e.groupNames[s]||e.raise("Invalid named capture referenced")}},c.regexp_disjunction=function(e){var t=this.options.ecmaVersion>=16;for(t&&(e.branchID=new Pe(e.branchID)),this.regexp_alternative(e);e.eat(124);)t&&(e.branchID=new Pe(e.branchID.parent)),this.regexp_alternative(e);t&&(e.branchID=e.branchID.parent),this.regexp_eatQuantifier(e,!0)&&e.raise("Nothing to repeat"),e.eat(123)&&e.raise("Lone quantifier brackets")},c.regexp_alternative=function(e){for(;e.pos<e.source.length&&this.regexp_eatTerm(e););},c.regexp_eatTerm=function(e){return this.regexp_eatAssertion(e)?(e.lastAssertionIsQuantifiable&&this.regexp_eatQuantifier(e)&&e.switchU&&e.raise("Invalid quantifier"),!0):(e.switchU?this.regexp_eatAtom(e):this.regexp_eatExtendedAtom(e))?(this.regexp_eatQuantifier(e),!0):!1},c.regexp_eatAssertion=function(e){var t=e.pos;if(e.lastAssertionIsQuantifiable=!1,e.eat(94)||e.eat(36))return!0;if(e.eat(92)){if(e.eat(66)||e.eat(98))return!0;e.pos=t}if(e.eat(40)&&e.eat(63)){var i=!1;if(this.options.ecmaVersion>=9&&(i=e.eat(60)),e.eat(61)||e.eat(33))return this.regexp_disjunction(e),e.eat(41)||e.raise("Unterminated group"),e.lastAssertionIsQuantifiable=!i,!0}return e.pos=t,!1},c.regexp_eatQuantifier=function(e,t){return t===void 0&&(t=!1),this.regexp_eatQuantifierPrefix(e,t)?(e.eat(63),!0):!1},c.regexp_eatQuantifierPrefix=function(e,t){return e.eat(42)||e.eat(43)||e.eat(63)||this.regexp_eatBracedQuantifier(e,t)},c.regexp_eatBracedQuantifier=function(e,t){var i=e.pos;if(e.eat(123)){var s=0,r=-1;if(this.regexp_eatDecimalDigits(e)&&(s=e.lastIntValue,e.eat(44)&&this.regexp_eatDecimalDigits(e)&&(r=e.lastIntValue),e.eat(125)))return r!==-1&&r<s&&!t&&e.raise("numbers out of order in {} quantifier"),!0;e.switchU&&!t&&e.raise("Incomplete quantifier"),e.pos=i}return!1},c.regexp_eatAtom=function(e){return this.regexp_eatPatternCharacters(e)||e.eat(46)||this.regexp_eatReverseSolidusAtomEscape(e)||this.regexp_eatCharacterClass(e)||this.regexp_eatUncapturingGroup(e)||this.regexp_eatCapturingGroup(e)},c.regexp_eatReverseSolidusAtomEscape=function(e){var t=e.pos;if(e.eat(92)){if(this.regexp_eatAtomEscape(e))return!0;e.pos=t}return!1},c.regexp_eatUncapturingGroup=function(e){var t=e.pos;if(e.eat(40)){if(e.eat(63)){if(this.options.ecmaVersion>=16){var i=this.regexp_eatModifiers(e),s=e.eat(45);if(i||s){for(var r=0;r<i.length;r++){var n=i.charAt(r);i.indexOf(n,r+1)>-1&&e.raise("Duplicate regular expression modifiers")}if(s){var u=this.regexp_eatModifiers(e);!i&&!u&&e.current()===58&&e.raise("Invalid regular expression modifiers");for(var o=0;o<u.length;o++){var h=u.charAt(o);(u.indexOf(h,o+1)>-1||i.indexOf(h)>-1)&&e.raise("Duplicate regular expression modifiers")}}}}if(e.eat(58)){if(this.regexp_disjunction(e),e.eat(41))return!0;e.raise("Unterminated group")}}e.pos=t}return!1},c.regexp_eatCapturingGroup=function(e){if(e.eat(40)){if(this.options.ecmaVersion>=9?this.regexp_groupSpecifier(e):e.current()===63&&e.raise("Invalid group"),this.regexp_disjunction(e),e.eat(41))return e.numCapturingParens+=1,!0;e.raise("Unterminated group")}return!1},c.regexp_eatModifiers=function(e){for(var t="",i=0;(i=e.current())!==-1&&Yt(i);)t+=O(i),e.advance();return t};function Yt(e){return e===105||e===109||e===115}c.regexp_eatExtendedAtom=function(e){return e.eat(46)||this.regexp_eatReverseSolidusAtomEscape(e)||this.regexp_eatCharacterClass(e)||this.regexp_eatUncapturingGroup(e)||this.regexp_eatCapturingGroup(e)||this.regexp_eatInvalidBracedQuantifier(e)||this.regexp_eatExtendedPatternCharacter(e)},c.regexp_eatInvalidBracedQuantifier=function(e){return this.regexp_eatBracedQuantifier(e,!0)&&e.raise("Nothing to repeat"),!1},c.regexp_eatSyntaxCharacter=function(e){var t=e.current();return ct(t)?(e.lastIntValue=t,e.advance(),!0):!1};function ct(e){return e===36||e>=40&&e<=43||e===46||e===63||e>=91&&e<=94||e>=123&&e<=125}c.regexp_eatPatternCharacters=function(e){for(var t=e.pos,i=0;(i=e.current())!==-1&&!ct(i);)e.advance();return e.pos!==t},c.regexp_eatExtendedPatternCharacter=function(e){var t=e.current();return t!==-1&&t!==36&&!(t>=40&&t<=43)&&t!==46&&t!==63&&t!==91&&t!==94&&t!==124?(e.advance(),!0):!1},c.regexp_groupSpecifier=function(e){if(e.eat(63)){this.regexp_eatGroupName(e)||e.raise("Invalid group");var t=this.options.ecmaVersion>=16,i=e.groupNames[e.lastStringValue];if(i)if(t)for(var s=0,r=i;s<r.length;s+=1){var n=r[s];n.separatedFrom(e.branchID)||e.raise("Duplicate capture group name")}else e.raise("Duplicate capture group name");t?(i||(e.groupNames[e.lastStringValue]=[])).push(e.branchID):e.groupNames[e.lastStringValue]=!0}},c.regexp_eatGroupName=function(e){if(e.lastStringValue="",e.eat(60)){if(this.regexp_eatRegExpIdentifierName(e)&&e.eat(62))return!0;e.raise("Invalid capture group name")}return!1},c.regexp_eatRegExpIdentifierName=function(e){if(e.lastStringValue="",this.regexp_eatRegExpIdentifierStart(e)){for(e.lastStringValue+=O(e.lastIntValue);this.regexp_eatRegExpIdentifierPart(e);)e.lastStringValue+=O(e.lastIntValue);return!0}return!1},c.regexp_eatRegExpIdentifierStart=function(e){var t=e.pos,i=this.options.ecmaVersion>=11,s=e.current(i);return e.advance(i),s===92&&this.regexp_eatRegExpUnicodeEscapeSequence(e,i)&&(s=e.lastIntValue),Xt(s)?(e.lastIntValue=s,!0):(e.pos=t,!1)};function Xt(e){return T(e,!0)||e===36||e===95}c.regexp_eatRegExpIdentifierPart=function(e){var t=e.pos,i=this.options.ecmaVersion>=11,s=e.current(i);return e.advance(i),s===92&&this.regexp_eatRegExpUnicodeEscapeSequence(e,i)&&(s=e.lastIntValue),Zt(s)?(e.lastIntValue=s,!0):(e.pos=t,!1)};function Zt(e){return L(e,!0)||e===36||e===95||e===8204||e===8205}c.regexp_eatAtomEscape=function(e){return this.regexp_eatBackReference(e)||this.regexp_eatCharacterClassEscape(e)||this.regexp_eatCharacterEscape(e)||e.switchN&&this.regexp_eatKGroupName(e)?!0:(e.switchU&&(e.current()===99&&e.raise("Invalid unicode escape"),e.raise("Invalid escape")),!1)},c.regexp_eatBackReference=function(e){var t=e.pos;if(this.regexp_eatDecimalEscape(e)){var i=e.lastIntValue;if(e.switchU)return i>e.maxBackReference&&(e.maxBackReference=i),!0;if(i<=e.numCapturingParens)return!0;e.pos=t}return!1},c.regexp_eatKGroupName=function(e){if(e.eat(107)){if(this.regexp_eatGroupName(e))return e.backReferenceNames.push(e.lastStringValue),!0;e.raise("Invalid named reference")}return!1},c.regexp_eatCharacterEscape=function(e){return this.regexp_eatControlEscape(e)||this.regexp_eatCControlLetter(e)||this.regexp_eatZero(e)||this.regexp_eatHexEscapeSequence(e)||this.regexp_eatRegExpUnicodeEscapeSequence(e,!1)||!e.switchU&&this.regexp_eatLegacyOctalEscapeSequence(e)||this.regexp_eatIdentityEscape(e)},c.regexp_eatCControlLetter=function(e){var t=e.pos;if(e.eat(99)){if(this.regexp_eatControlLetter(e))return!0;e.pos=t}return!1},c.regexp_eatZero=function(e){return e.current()===48&&!pe(e.lookahead())?(e.lastIntValue=0,e.advance(),!0):!1},c.regexp_eatControlEscape=function(e){var t=e.current();return t===116?(e.lastIntValue=9,e.advance(),!0):t===110?(e.lastIntValue=10,e.advance(),!0):t===118?(e.lastIntValue=11,e.advance(),!0):t===102?(e.lastIntValue=12,e.advance(),!0):t===114?(e.lastIntValue=13,e.advance(),!0):!1},c.regexp_eatControlLetter=function(e){var t=e.current();return lt(t)?(e.lastIntValue=t%32,e.advance(),!0):!1};function lt(e){return e>=65&&e<=90||e>=97&&e<=122}c.regexp_eatRegExpUnicodeEscapeSequence=function(e,t){t===void 0&&(t=!1);var i=e.pos,s=t||e.switchU;if(e.eat(117)){if(this.regexp_eatFixedHexDigits(e,4)){var r=e.lastIntValue;if(s&&r>=55296&&r<=56319){var n=e.pos;if(e.eat(92)&&e.eat(117)&&this.regexp_eatFixedHexDigits(e,4)){var u=e.lastIntValue;if(u>=56320&&u<=57343)return e.lastIntValue=(r-55296)*1024+(u-56320)+65536,!0}e.pos=n,e.lastIntValue=r}return!0}if(s&&e.eat(123)&&this.regexp_eatHexDigits(e)&&e.eat(125)&&Jt(e.lastIntValue))return!0;s&&e.raise("Invalid unicode escape"),e.pos=i}return!1};function Jt(e){return e>=0&&e<=1114111}c.regexp_eatIdentityEscape=function(e){if(e.switchU)return this.regexp_eatSyntaxCharacter(e)?!0:e.eat(47)?(e.lastIntValue=47,!0):!1;var t=e.current();return t!==99&&(!e.switchN||t!==107)?(e.lastIntValue=t,e.advance(),!0):!1},c.regexp_eatDecimalEscape=function(e){e.lastIntValue=0;var t=e.current();if(t>=49&&t<=57){do e.lastIntValue=10*e.lastIntValue+(t-48),e.advance();while((t=e.current())>=48&&t<=57);return!0}return!1};var pt=0,F=1,V=2;c.regexp_eatCharacterClassEscape=function(e){var t=e.current();if($t(t))return e.lastIntValue=-1,e.advance(),F;var i=!1;if(e.switchU&&this.options.ecmaVersion>=9&&((i=t===80)||t===112)){e.lastIntValue=-1,e.advance();var s;if(e.eat(123)&&(s=this.regexp_eatUnicodePropertyValueExpression(e))&&e.eat(125))return i&&s===V&&e.raise("Invalid property name"),s;e.raise("Invalid property name")}return pt};function $t(e){return e===100||e===68||e===115||e===83||e===119||e===87}c.regexp_eatUnicodePropertyValueExpression=function(e){var t=e.pos;if(this.regexp_eatUnicodePropertyName(e)&&e.eat(61)){var i=e.lastStringValue;if(this.regexp_eatUnicodePropertyValue(e)){var s=e.lastStringValue;return this.regexp_validateUnicodePropertyNameAndValue(e,i,s),F}}if(e.pos=t,this.regexp_eatLoneUnicodePropertyNameOrValue(e)){var r=e.lastStringValue;return this.regexp_validateUnicodePropertyNameOrValue(e,r)}return pt},c.regexp_validateUnicodePropertyNameAndValue=function(e,t,i){W(e.unicodeProperties.nonBinary,t)||e.raise("Invalid property name"),e.unicodeProperties.nonBinary[t].test(i)||e.raise("Invalid property value")},c.regexp_validateUnicodePropertyNameOrValue=function(e,t){if(e.unicodeProperties.binary.test(t))return F;if(e.switchV&&e.unicodeProperties.binaryOfStrings.test(t))return V;e.raise("Invalid property name")},c.regexp_eatUnicodePropertyName=function(e){var t=0;for(e.lastStringValue="";ft(t=e.current());)e.lastStringValue+=O(t),e.advance();return e.lastStringValue!==""};function ft(e){return lt(e)||e===95}c.regexp_eatUnicodePropertyValue=function(e){var t=0;for(e.lastStringValue="";ei(t=e.current());)e.lastStringValue+=O(t),e.advance();return e.lastStringValue!==""};function ei(e){return ft(e)||pe(e)}c.regexp_eatLoneUnicodePropertyNameOrValue=function(e){return this.regexp_eatUnicodePropertyValue(e)},c.regexp_eatCharacterClass=function(e){if(e.eat(91)){var t=e.eat(94),i=this.regexp_classContents(e);return e.eat(93)||e.raise("Unterminated character class"),t&&i===V&&e.raise("Negated character class may contain strings"),!0}return!1},c.regexp_classContents=function(e){return e.current()===93?F:e.switchV?this.regexp_classSetExpression(e):(this.regexp_nonEmptyClassRanges(e),F)},c.regexp_nonEmptyClassRanges=function(e){for(;this.regexp_eatClassAtom(e);){var t=e.lastIntValue;if(e.eat(45)&&this.regexp_eatClassAtom(e)){var i=e.lastIntValue;e.switchU&&(t===-1||i===-1)&&e.raise("Invalid character class"),t!==-1&&i!==-1&&t>i&&e.raise("Range out of order in character class")}}},c.regexp_eatClassAtom=function(e){var t=e.pos;if(e.eat(92)){if(this.regexp_eatClassEscape(e))return!0;if(e.switchU){var i=e.current();(i===99||mt(i))&&e.raise("Invalid class escape"),e.raise("Invalid escape")}e.pos=t}var s=e.current();return s!==93?(e.lastIntValue=s,e.advance(),!0):!1},c.regexp_eatClassEscape=function(e){var t=e.pos;if(e.eat(98))return e.lastIntValue=8,!0;if(e.switchU&&e.eat(45))return e.lastIntValue=45,!0;if(!e.switchU&&e.eat(99)){if(this.regexp_eatClassControlLetter(e))return!0;e.pos=t}return this.regexp_eatCharacterClassEscape(e)||this.regexp_eatCharacterEscape(e)},c.regexp_classSetExpression=function(e){var t=F,i;if(!this.regexp_eatClassSetRange(e))if(i=this.regexp_eatClassSetOperand(e)){i===V&&(t=V);for(var s=e.pos;e.eatChars([38,38]);){if(e.current()!==38&&(i=this.regexp_eatClassSetOperand(e))){i!==V&&(t=F);continue}e.raise("Invalid character in character class")}if(s!==e.pos)return t;for(;e.eatChars([45,45]);)this.regexp_eatClassSetOperand(e)||e.raise("Invalid character in character class");if(s!==e.pos)return t}else e.raise("Invalid character in character class");for(;;)if(!this.regexp_eatClassSetRange(e)){if(i=this.regexp_eatClassSetOperand(e),!i)return t;i===V&&(t=V)}},c.regexp_eatClassSetRange=function(e){var t=e.pos;if(this.regexp_eatClassSetCharacter(e)){var i=e.lastIntValue;if(e.eat(45)&&this.regexp_eatClassSetCharacter(e)){var s=e.lastIntValue;return i!==-1&&s!==-1&&i>s&&e.raise("Range out of order in character class"),!0}e.pos=t}return!1},c.regexp_eatClassSetOperand=function(e){return this.regexp_eatClassSetCharacter(e)?F:this.regexp_eatClassStringDisjunction(e)||this.regexp_eatNestedClass(e)},c.regexp_eatNestedClass=function(e){var t=e.pos;if(e.eat(91)){var i=e.eat(94),s=this.regexp_classContents(e);if(e.eat(93))return i&&s===V&&e.raise("Negated character class may contain strings"),s;e.pos=t}if(e.eat(92)){var r=this.regexp_eatCharacterClassEscape(e);if(r)return r;e.pos=t}return null},c.regexp_eatClassStringDisjunction=function(e){var t=e.pos;if(e.eatChars([92,113])){if(e.eat(123)){var i=this.regexp_classStringDisjunctionContents(e);if(e.eat(125))return i}else e.raise("Invalid escape");e.pos=t}return null},c.regexp_classStringDisjunctionContents=function(e){for(var t=this.regexp_classString(e);e.eat(124);)this.regexp_classString(e)===V&&(t=V);return t},c.regexp_classString=function(e){for(var t=0;this.regexp_eatClassSetCharacter(e);)t++;return t===1?F:V},c.regexp_eatClassSetCharacter=function(e){var t=e.pos;if(e.eat(92))return this.regexp_eatCharacterEscape(e)||this.regexp_eatClassSetReservedPunctuator(e)?!0:e.eat(98)?(e.lastIntValue=8,!0):(e.pos=t,!1);var i=e.current();return i<0||i===e.lookahead()&&ti(i)||ii(i)?!1:(e.advance(),e.lastIntValue=i,!0)};function ti(e){return e===33||e>=35&&e<=38||e>=42&&e<=44||e===46||e>=58&&e<=64||e===94||e===96||e===126}function ii(e){return e===40||e===41||e===45||e===47||e>=91&&e<=93||e>=123&&e<=125}c.regexp_eatClassSetReservedPunctuator=function(e){var t=e.current();return si(t)?(e.lastIntValue=t,e.advance(),!0):!1};function si(e){return e===33||e===35||e===37||e===38||e===44||e===45||e>=58&&e<=62||e===64||e===96||e===126}c.regexp_eatClassControlLetter=function(e){var t=e.current();return pe(t)||t===95?(e.lastIntValue=t%32,e.advance(),!0):!1},c.regexp_eatHexEscapeSequence=function(e){var t=e.pos;if(e.eat(120)){if(this.regexp_eatFixedHexDigits(e,2))return!0;e.switchU&&e.raise("Invalid escape"),e.pos=t}return!1},c.regexp_eatDecimalDigits=function(e){var t=e.pos,i=0;for(e.lastIntValue=0;pe(i=e.current());)e.lastIntValue=10*e.lastIntValue+(i-48),e.advance();return e.pos!==t};function pe(e){return e>=48&&e<=57}c.regexp_eatHexDigits=function(e){var t=e.pos,i=0;for(e.lastIntValue=0;dt(i=e.current());)e.lastIntValue=16*e.lastIntValue+xt(i),e.advance();return e.pos!==t};function dt(e){return e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102}function xt(e){return e>=65&&e<=70?10+(e-65):e>=97&&e<=102?10+(e-97):e-48}c.regexp_eatLegacyOctalEscapeSequence=function(e){if(this.regexp_eatOctalDigit(e)){var t=e.lastIntValue;if(this.regexp_eatOctalDigit(e)){var i=e.lastIntValue;t<=3&&this.regexp_eatOctalDigit(e)?e.lastIntValue=t*64+i*8+e.lastIntValue:e.lastIntValue=t*8+i}else e.lastIntValue=t;return!0}return!1},c.regexp_eatOctalDigit=function(e){var t=e.current();return mt(t)?(e.lastIntValue=t-48,e.advance(),!0):(e.lastIntValue=0,!1)};function mt(e){return e>=48&&e<=55}c.regexp_eatFixedHexDigits=function(e,t){var i=e.pos;e.lastIntValue=0;for(var s=0;s<t;++s){var r=e.current();if(!dt(r))return e.pos=i,!1;e.lastIntValue=16*e.lastIntValue+xt(r),e.advance()}return!0};var fe=function(t){this.type=t.type,this.value=t.value,this.start=t.start,this.end=t.end,t.options.locations&&(this.loc=new $(t,t.startLoc,t.endLoc)),t.options.ranges&&(this.range=[t.start,t.end])},x=C.prototype;x.next=function(e){!e&&this.type.keyword&&this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword "+this.type.keyword),this.options.onToken&&this.options.onToken(new fe(this)),this.lastTokEnd=this.end,this.lastTokStart=this.start,this.lastTokEndLoc=this.endLoc,this.lastTokStartLoc=this.startLoc,this.nextToken()},x.getToken=function(){return this.next(),new fe(this)},typeof Symbol<"u"&&(x[Symbol.iterator]=function(){var e=this;return{next:function(){var t=e.getToken();return{done:t.type===a.eof,value:t}}}}),x.nextToken=function(){var e=this.curContext();if((!e||!e.preserveSpace)&&this.skipSpace(),this.start=this.pos,this.options.locations&&(this.startLoc=this.curPosition()),this.pos>=this.input.length)return this.finishToken(a.eof);if(e.override)return e.override(this);this.readToken(this.fullCharCodeAtPos())},x.readToken=function(e){return T(e,this.options.ecmaVersion>=6)||e===92?this.readWord():this.getTokenFromCode(e)},x.fullCharCodeAt=function(e){var t=this.input.charCodeAt(e);if(t<=55295||t>=56320)return t;var i=this.input.charCodeAt(e+1);return i<=56319||i>=57344?t:(t<<10)+i-56613888},x.fullCharCodeAtPos=function(){return this.fullCharCodeAt(this.pos)},x.skipBlockComment=function(){var e=this.options.onComment&&this.curPosition(),t=this.pos,i=this.input.indexOf("*/",this.pos+=2);if(i===-1&&this.raise(this.pos-2,"Unterminated comment"),this.pos=i+2,this.options.locations)for(var s=void 0,r=t;(s=Be(this.input,r,this.pos))>-1;)++this.curLine,r=this.lineStart=s;this.options.onComment&&this.options.onComment(!0,this.input.slice(t+2,i),t,this.pos,e,this.curPosition())},x.skipLineComment=function(e){for(var t=this.pos,i=this.options.onComment&&this.curPosition(),s=this.input.charCodeAt(this.pos+=e);this.pos<this.input.length&&!U(s);)s=this.input.charCodeAt(++this.pos);this.options.onComment&&this.options.onComment(!1,this.input.slice(t+e,this.pos),t,this.pos,i,this.curPosition())},x.skipSpace=function(){e:for(;this.pos<this.input.length;){var e=this.input.charCodeAt(this.pos);switch(e){case 32:case 160:++this.pos;break;case 13:this.input.charCodeAt(this.pos+1)===10&&++this.pos;case 10:case 8232:case 8233:++this.pos,this.options.locations&&(++this.curLine,this.lineStart=this.pos);break;case 47:switch(this.input.charCodeAt(this.pos+1)){case 42:this.skipBlockComment();break;case 47:this.skipLineComment(2);break;default:break e}break;default:if(e>8&&e<14||e>=5760&&be.test(String.fromCharCode(e)))++this.pos;else break e}}},x.finishToken=function(e,t){this.end=this.pos,this.options.locations&&(this.endLoc=this.curPosition());var i=this.type;this.type=e,this.value=t,this.updateContext(i)},x.readToken_dot=function(){var e=this.input.charCodeAt(this.pos+1);if(e>=48&&e<=57)return this.readNumber(!0);var t=this.input.charCodeAt(this.pos+2);return this.options.ecmaVersion>=6&&e===46&&t===46?(this.pos+=3,this.finishToken(a.ellipsis)):(++this.pos,this.finishToken(a.dot))},x.readToken_slash=function(){var e=this.input.charCodeAt(this.pos+1);return this.exprAllowed?(++this.pos,this.readRegexp()):e===61?this.finishOp(a.assign,2):this.finishOp(a.slash,1)},x.readToken_mult_modulo_exp=function(e){var t=this.input.charCodeAt(this.pos+1),i=1,s=e===42?a.star:a.modulo;return this.options.ecmaVersion>=7&&e===42&&t===42&&(++i,s=a.starstar,t=this.input.charCodeAt(this.pos+2)),t===61?this.finishOp(a.assign,i+1):this.finishOp(s,i)},x.readToken_pipe_amp=function(e){var t=this.input.charCodeAt(this.pos+1);if(t===e){if(this.options.ecmaVersion>=12){var i=this.input.charCodeAt(this.pos+2);if(i===61)return this.finishOp(a.assign,3)}return this.finishOp(e===124?a.logicalOR:a.logicalAND,2)}return t===61?this.finishOp(a.assign,2):this.finishOp(e===124?a.bitwiseOR:a.bitwiseAND,1)},x.readToken_caret=function(){var e=this.input.charCodeAt(this.pos+1);return e===61?this.finishOp(a.assign,2):this.finishOp(a.bitwiseXOR,1)},x.readToken_plus_min=function(e){var t=this.input.charCodeAt(this.pos+1);return t===e?t===45&&!this.inModule&&this.input.charCodeAt(this.pos+2)===62&&(this.lastTokEnd===0||k.test(this.input.slice(this.lastTokEnd,this.pos)))?(this.skipLineComment(3),this.skipSpace(),this.nextToken()):this.finishOp(a.incDec,2):t===61?this.finishOp(a.assign,2):this.finishOp(a.plusMin,1)},x.readToken_lt_gt=function(e){var t=this.input.charCodeAt(this.pos+1),i=1;return t===e?(i=e===62&&this.input.charCodeAt(this.pos+2)===62?3:2,this.input.charCodeAt(this.pos+i)===61?this.finishOp(a.assign,i+1):this.finishOp(a.bitShift,i)):t===33&&e===60&&!this.inModule&&this.input.charCodeAt(this.pos+2)===45&&this.input.charCodeAt(this.pos+3)===45?(this.skipLineComment(4),this.skipSpace(),this.nextToken()):(t===61&&(i=2),this.finishOp(a.relational,i))},x.readToken_eq_excl=function(e){var t=this.input.charCodeAt(this.pos+1);return t===61?this.finishOp(a.equality,this.input.charCodeAt(this.pos+2)===61?3:2):e===61&&t===62&&this.options.ecmaVersion>=6?(this.pos+=2,this.finishToken(a.arrow)):this.finishOp(e===61?a.eq:a.prefix,1)},x.readToken_question=function(){var e=this.options.ecmaVersion;if(e>=11){var t=this.input.charCodeAt(this.pos+1);if(t===46){var i=this.input.charCodeAt(this.pos+2);if(i<48||i>57)return this.finishOp(a.questionDot,2)}if(t===63){if(e>=12){var s=this.input.charCodeAt(this.pos+2);if(s===61)return this.finishOp(a.assign,3)}return this.finishOp(a.coalesce,2)}}return this.finishOp(a.question,1)},x.readToken_numberSign=function(){var e=this.options.ecmaVersion,t=35;if(e>=13&&this.pos<this.input.length-1&&(++this.pos,t=this.fullCharCodeAtPos(),T(t,!0)||t===92))return this.finishToken(a.privateId,this.readWord1());this.raise(this.pos,"Unexpected character '"+O(t)+"'")},x.getTokenFromCode=function(e){switch(e){case 46:return this.readToken_dot();case 40:return++this.pos,this.finishToken(a.parenL);case 41:return++this.pos,this.finishToken(a.parenR);case 59:return++this.pos,this.finishToken(a.semi);case 44:return++this.pos,this.finishToken(a.comma);case 91:return++this.pos,this.finishToken(a.bracketL);case 93:return++this.pos,this.finishToken(a.bracketR);case 123:return++this.pos,this.finishToken(a.braceL);case 125:return++this.pos,this.finishToken(a.braceR);case 58:return++this.pos,this.finishToken(a.colon);case 96:if(this.options.ecmaVersion<6)break;return++this.pos,this.finishToken(a.backQuote);case 48:var t=this.input.charCodeAt(this.pos+1);if(t===120||t===88)return this.readRadixNumber(16);if(this.options.ecmaVersion>=6){if(t===111||t===79)return this.readRadixNumber(8);if(t===98||t===66)return this.readRadixNumber(2)}case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return this.readNumber(!1);case 34:case 39:return this.readString(e);case 47:return this.readToken_slash();case 37:case 42:return this.readToken_mult_modulo_exp(e);case 124:case 38:return this.readToken_pipe_amp(e);case 94:return this.readToken_caret();case 43:case 45:return this.readToken_plus_min(e);case 60:case 62:return this.readToken_lt_gt(e);case 61:case 33:return this.readToken_eq_excl(e);case 63:return this.readToken_question();case 126:return this.finishOp(a.prefix,1);case 35:return this.readToken_numberSign()}this.raise(this.pos,"Unexpected character '"+O(e)+"'")},x.finishOp=function(e,t){var i=this.input.slice(this.pos,this.pos+t);return this.pos+=t,this.finishToken(e,i)},x.readRegexp=function(){for(var e,t,i=this.pos;;){this.pos>=this.input.length&&this.raise(i,"Unterminated regular expression");var s=this.input.charAt(this.pos);if(k.test(s)&&this.raise(i,"Unterminated regular expression"),e)e=!1;else{if(s==="[")t=!0;else if(s==="]"&&t)t=!1;else if(s==="/"&&!t)break;e=s==="\\"}++this.pos}var r=this.input.slice(i,this.pos);++this.pos;var n=this.pos,u=this.readWord1();this.containsEsc&&this.unexpected(n);var o=this.regexpState||(this.regexpState=new R(this));o.reset(i,r,u),this.validateRegExpFlags(o),this.validateRegExpPattern(o);var h=null;try{h=new RegExp(r,u)}catch(f){}return this.finishToken(a.regexp,{pattern:r,flags:u,value:h})},x.readInt=function(e,t,i){for(var s=this.options.ecmaVersion>=12&&t===void 0,r=i&&this.input.charCodeAt(this.pos)===48,n=this.pos,u=0,o=0,h=0,f=t==null?1/0:t;h<f;++h,++this.pos){var d=this.input.charCodeAt(this.pos),y=void 0;if(s&&d===95){r&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed in legacy octal numeric literals"),o===95&&this.raiseRecoverable(this.pos,"Numeric separator must be exactly one underscore"),h===0&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed at the first of digits"),o=d;continue}if(d>=97?y=d-97+10:d>=65?y=d-65+10:d>=48&&d<=57?y=d-48:y=1/0,y>=e)break;o=d,u=u*e+y}return s&&o===95&&this.raiseRecoverable(this.pos-1,"Numeric separator is not allowed at the last of digits"),this.pos===n||t!=null&&this.pos-n!==t?null:u};function ai(e,t){return t?parseInt(e,8):parseFloat(e.replace(/_/g,""))}function vt(e){return typeof BigInt!="function"?null:BigInt(e.replace(/_/g,""))}x.readRadixNumber=function(e){var t=this.pos;this.pos+=2;var i=this.readInt(e);return i==null&&this.raise(this.start+2,"Expected number in radix "+e),this.options.ecmaVersion>=11&&this.input.charCodeAt(this.pos)===110?(i=vt(this.input.slice(t,this.pos)),++this.pos):T(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(a.num,i)},x.readNumber=function(e){var t=this.pos;!e&&this.readInt(10,void 0,!0)===null&&this.raise(t,"Invalid number");var i=this.pos-t>=2&&this.input.charCodeAt(t)===48;i&&this.strict&&this.raise(t,"Invalid number");var s=this.input.charCodeAt(this.pos);if(!i&&!e&&this.options.ecmaVersion>=11&&s===110){var r=vt(this.input.slice(t,this.pos));return++this.pos,T(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(a.num,r)}i&&/[89]/.test(this.input.slice(t,this.pos))&&(i=!1),s===46&&!i&&(++this.pos,this.readInt(10),s=this.input.charCodeAt(this.pos)),(s===69||s===101)&&!i&&(s=this.input.charCodeAt(++this.pos),(s===43||s===45)&&++this.pos,this.readInt(10)===null&&this.raise(t,"Invalid number")),T(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number");var n=ai(this.input.slice(t,this.pos),i);return this.finishToken(a.num,n)},x.readCodePoint=function(){var e=this.input.charCodeAt(this.pos),t;if(e===123){this.options.ecmaVersion<6&&this.unexpected();var i=++this.pos;t=this.readHexChar(this.input.indexOf("}",this.pos)-this.pos),++this.pos,t>1114111&&this.invalidStringToken(i,"Code point out of bounds")}else t=this.readHexChar(4);return t},x.readString=function(e){for(var t="",i=++this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated string constant");var s=this.input.charCodeAt(this.pos);if(s===e)break;s===92?(t+=this.input.slice(i,this.pos),t+=this.readEscapedChar(!1),i=this.pos):s===8232||s===8233?(this.options.ecmaVersion<10&&this.raise(this.start,"Unterminated string constant"),++this.pos,this.options.locations&&(this.curLine++,this.lineStart=this.pos)):(U(s)&&this.raise(this.start,"Unterminated string constant"),++this.pos)}return t+=this.input.slice(i,this.pos++),this.finishToken(a.string,t)};var gt={};x.tryReadTemplateToken=function(){this.inTemplateElement=!0;try{this.readTmplToken()}catch(e){if(e===gt)this.readInvalidTemplateToken();else throw e}this.inTemplateElement=!1},x.invalidStringToken=function(e,t){if(this.inTemplateElement&&this.options.ecmaVersion>=9)throw gt;this.raise(e,t)},x.readTmplToken=function(){for(var e="",t=this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated template");var i=this.input.charCodeAt(this.pos);if(i===96||i===36&&this.input.charCodeAt(this.pos+1)===123)return this.pos===this.start&&(this.type===a.template||this.type===a.invalidTemplate)?i===36?(this.pos+=2,this.finishToken(a.dollarBraceL)):(++this.pos,this.finishToken(a.backQuote)):(e+=this.input.slice(t,this.pos),this.finishToken(a.template,e));if(i===92)e+=this.input.slice(t,this.pos),e+=this.readEscapedChar(!0),t=this.pos;else if(U(i)){switch(e+=this.input.slice(t,this.pos),++this.pos,i){case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:e+=`
`;break;default:e+=String.fromCharCode(i);break}this.options.locations&&(++this.curLine,this.lineStart=this.pos),t=this.pos}else++this.pos}},x.readInvalidTemplateToken=function(){for(;this.pos<this.input.length;this.pos++)switch(this.input[this.pos]){case"\\":++this.pos;break;case"$":if(this.input[this.pos+1]!=="{")break;case"`":return this.finishToken(a.invalidTemplate,this.input.slice(this.start,this.pos));case"\r":this.input[this.pos+1]===`
`&&++this.pos;case`
`:case"\u2028":case"\u2029":++this.curLine,this.lineStart=this.pos+1;break}this.raise(this.start,"Unterminated template")},x.readEscapedChar=function(e){var t=this.input.charCodeAt(++this.pos);switch(++this.pos,t){case 110:return`
`;case 114:return"\r";case 120:return String.fromCharCode(this.readHexChar(2));case 117:return O(this.readCodePoint());case 116:return"	";case 98:return"\b";case 118:return"\v";case 102:return"\f";case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:return this.options.locations&&(this.lineStart=this.pos,++this.curLine),"";case 56:case 57:if(this.strict&&this.invalidStringToken(this.pos-1,"Invalid escape sequence"),e){var i=this.pos-1;this.invalidStringToken(i,"Invalid escape sequence in template string")}default:if(t>=48&&t<=55){var s=this.input.substr(this.pos-1,3).match(/^[0-7]+/)[0],r=parseInt(s,8);return r>255&&(s=s.slice(0,-1),r=parseInt(s,8)),this.pos+=s.length-1,t=this.input.charCodeAt(this.pos),(s!=="0"||t===56||t===57)&&(this.strict||e)&&this.invalidStringToken(this.pos-1-s.length,e?"Octal literal in template string":"Octal literal in strict mode"),String.fromCharCode(r)}return U(t)?(this.options.locations&&(this.lineStart=this.pos,++this.curLine),""):String.fromCharCode(t)}},x.readHexChar=function(e){var t=this.pos,i=this.readInt(16,e);return i===null&&this.invalidStringToken(t,"Bad character escape sequence"),i},x.readWord1=function(){this.containsEsc=!1;for(var e="",t=!0,i=this.pos,s=this.options.ecmaVersion>=6;this.pos<this.input.length;){var r=this.fullCharCodeAtPos();if(L(r,s))this.pos+=r<=65535?1:2;else if(r===92){this.containsEsc=!0,e+=this.input.slice(i,this.pos);var n=this.pos;this.input.charCodeAt(++this.pos)!==117&&this.invalidStringToken(this.pos,"Expecting Unicode escape sequence \\uXXXX"),++this.pos;var u=this.readCodePoint();(t?T:L)(u,s)||this.invalidStringToken(n,"Invalid Unicode escape"),e+=O(u),i=this.pos}else break;t=!1}return e+this.input.slice(i,this.pos)},x.readWord=function(){var e=this.readWord1(),t=a.name;if(this.keywords.test(e)){var i=kt(e);(!this.containsEsc||i!==a._in&&i!==a._instanceof)&&(t=i)}return this.finishToken(t,e)};var bt="8.19.2";C.acorn={Parser:C,version:bt,defaultOptions:re,Position:H,SourceLocation:$,getLineInfo:ye,Node:ie,TokenType:v,tokTypes:a,keywordTypes:Z,TokContext:N,tokContexts:b,isIdentifierChar:L,isIdentifierStart:T,Token:fe,isNewLine:U,lineBreak:k,lineBreakG:Oe,nonASCIIwhitespace:be};function ri(e,t){return C.parse(e,t)}function ni(e,t,i){return C.parseExpressionAt(e,t,i)}function ui(e,t){return C.tokenizer(e,t)}g.Node=ie,g.Parser=C,g.Position=H,g.SourceLocation=$,g.TokContext=N,g.Token=fe,g.TokenType=v,g.defaultOptions=re,g.getLineInfo=ye,g.isIdentifierChar=L,g.isIdentifierStart=T,g.isNewLine=U,g.keywordTypes=Z,g.lineBreak=k,g.lineBreakG=Oe,g.nonASCIIwhitespace=be,g.parse=ri,g.parseExpressionAt=ni,g.tokContexts=b,g.tokTypes=a,g.tokenizer=ui,g.version=bt})),xe.exports};
// fflate 0.8.4 (MIT, https://github.com/101arrowz/fflate): gunzip/unzlib/inflate, minified; used on old TV engines (src/oldtv.js).
window.__vivFflate=function(){var __f=(()=>{var R=Object.defineProperty;var xr=Object.getOwnPropertyDescriptor;var zr=Object.getOwnPropertyNames;var Ar=Object.prototype.hasOwnProperty;var Mr=(r,t)=>{for(var n in t)R(r,n,{get:t[n],enumerable:!0})},Sr=(r,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of zr(t))!Ar.call(r,e)&&e!==n&&R(r,e,{get:()=>t[e],enumerable:!(a=xr(t,e))||a.enumerable});return r};var Dr=r=>Sr(R({},"__esModule",{value:!0}),r);var Hr={};Mr(Hr,{gunzipSync:()=>vr,inflateSync:()=>lr,unzlibSync:()=>cr});var h=Uint8Array,D=Uint16Array,Ur=Int32Array,ir=new h([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ar=new h([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Cr=new h([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),or=function(r,t){for(var n=new D(31),a=0;a<31;++a)n[a]=t+=1<<r[a-1];for(var e=new Ur(n[30]),a=1;a<30;++a)for(var p=n[a];p<n[a+1];++p)e[p]=p-n[a]<<5|a;return{b:n,r:e}},fr=or(ir,2),sr=fr.b,Fr=fr.r;sr[28]=258,Fr[258]=28;var hr=or(ar,0),Tr=hr.b,Rr=hr.r,Y=new D(32768);for(o=0;o<32768;++o)y=(o&43690)>>1|(o&21845)<<1,y=(y&52428)>>2|(y&13107)<<2,y=(y&61680)>>4|(y&3855)<<4,Y[o]=((y&65280)>>8|(y&255)<<8)>>1;var y,o,I=(function(r,t,n){for(var a=r.length,e=0,p=new D(t);e<a;++e)r[e]&&++p[r[e]-1];var w=new D(t);for(e=1;e<t;++e)w[e]=w[e-1]+p[e-1]<<1;var c;if(n){c=new D(1<<t);var z=15-t;for(e=0;e<a;++e)if(r[e])for(var A=e<<4|r[e],g=t-r[e],i=w[r[e]-1]++<<g,f=i|(1<<g)-1;i<=f;++i)c[Y[i]>>z]=A}else for(c=new D(a),e=0;e<a;++e)r[e]&&(c[e]=Y[w[r[e]-1]++]>>15-r[e]);return c}),B=new h(288);for(o=0;o<144;++o)B[o]=8;var o;for(o=144;o<256;++o)B[o]=9;var o;for(o=256;o<280;++o)B[o]=7;var o;for(o=280;o<288;++o)B[o]=8;var o,ur=new h(32);for(o=0;o<32;++o)ur[o]=5;var o;var Ir=I(B,9,1);var Br=I(ur,5,1),V=function(r){for(var t=r[0],n=1;n<r.length;++n)r[n]>t&&(t=r[n]);return t},v=function(r,t,n){var a=t/8|0;return(r[a]|r[a+1]<<8)>>(t&7)&n},W=function(r,t){var n=t/8|0;return(r[n]|r[n+1]<<8|r[n+2]<<16)>>(t&7)},Or=function(r){return(r+7)/8|0},Zr=function(r,t,n){return(t==null||t<0)&&(t=0),(n==null||n>r.length)&&(n=r.length),new h(r.subarray(t,n))};var Er=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],s=function(r,t,n){var a=new Error(t||Er[r]);if(a.code=r,Error.captureStackTrace&&Error.captureStackTrace(a,s),!n)throw a;return a},J=function(r,t,n,a){var e=r.length,p=a?a.length:0,w=e*8,c=!n,z=t.i,A=c||z!=2,g=t.f||0,i=t.p||0,f=t.b||0,m=t.l,O=t.d,U=t.m,C=t.n;if(!e||g&&!m)return c?new h(0):n.subarray(0,t.b||0);c&&(n=new h(e*3));var E=function(tr){var nr=n.length;if(tr>nr){var er=new h(Math.max(nr*2,tr));er.set(n),n=er}};do{if(!m){g=v(r,i,1);var G=v(r,i+1,3);if(i+=3,G)if(G==1)m=Ir,O=Br,U=9,C=5;else if(G==2){var j=v(r,i,31)+257,K=v(r,i+10,15)+4,Q=j+v(r,i+5,31)+1;i+=14;for(var F=new h(Q),L=new h(19),u=0;u<K;++u)L[Cr[u]]=v(r,i+u*3,7);i+=K*3;for(var X=V(L),pr=(1<<X)-1,gr=I(L,X,1),u=0;u<Q;){var d=gr[v(r,i,pr)];i+=d&15;var l=d>>4;if(l<16)F[u++]=l;else{var M=0,Z=0;for(l==16?(Z=3+v(r,i,3),i+=2,M=F[u-1]):l==17?(Z=3+v(r,i,7),i+=3):l==18&&(Z=11+v(r,i,127),i+=7);Z--;)F[u++]=M}}var k=F.subarray(0,j),x=F.subarray(j);U=V(k),C=V(x),m=I(k,U,1),O=I(x,C,1)}else s(1);else{var l=Or(i)+4,q=r[l-4]|r[l-3]<<8,$=l+q;if($>e){z&&s(0);break}A&&E(f+q),n.set(r.subarray(l,Math.min($,l+n.length-f)),f),t.b=f+=q,t.p=i=$*8,t.f=g;continue}if(i>w){z&&s(0);break}}A&&E(f+131072);for(var yr=(1<<U)-1,wr=(1<<C)-1,P=i;;P=i){var M=m[W(r,i)&yr],S=M>>4;if(i+=M&15,i>w){z&&s(0);break}if(M||s(2),S<256)n[f++]=S;else if(S==256){P=i,m=null;break}else{var b=S-254;if(S>264){var u=S-257,T=ir[u];b=v(r,i,(1<<T)-1)+sr[u],i+=T}var H=O[W(r,i)&wr],N=H>>4;H||s(3),i+=H&15;var x=Tr[N];if(N>3){var T=ar[N];x+=W(r,i)&(1<<T)-1,i+=T}if(i>w){z&&s(0);break}A&&E(f+131072);var _=f+b;if(f<x){var rr=p-x,mr=Math.min(x,_);for(rr+f<0&&s(3);f<mr;++f)n[f]=a[rr+f]}for(;f<_;++f)n[f]=n[f-x]}}t.l=m,t.p=P,t.b=f,t.f=g,m&&(g=1,t.m=U,t.d=O,t.n=C)}while(!g&&(A||f<n.length));return f!=n.length&&c?Zr(n,0,f):n.subarray(0,f)};var Gr=new h(0);var qr=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&s(6,"invalid gzip data");var t=r[3],n=10;t&4&&(n+=(r[10]|r[11]<<8)+2);for(var a=(t>>3&1)+(t>>4&1);a>0;a-=!r[n++]);return n+(t&2)},$r=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};var jr=function(r,t){return((r[0]&15)!=8||r[0]>>4>7||(r[0]<<8|r[1])%31)&&s(6,"invalid zlib data"),(r[1]>>5&1)==+!t&&s(6,"invalid zlib data: "+(r[1]&32?"need":"unexpected")+" dictionary"),(r[1]>>3&4)+2};function lr(r,t){return J(r,{i:2},t&&t.out,t&&t.dictionary)}function vr(r,t){var n=qr(r),a=r.length-n-8,e=$r(r);return(a<0||e>a*1032)&&s(6,"invalid gzip data"),J(r.subarray(n,-8),{i:2},t&&t.out||new h(e),t&&t.dictionary)}function cr(r,t){return J(r.subarray(jr(r,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Lr=typeof TextDecoder<"u"&&new TextDecoder,Pr=0;try{Lr.decode(Gr,{stream:!0}),Pr=1}catch(r){}return Dr(Hr);})();
return __f;};
// Old TV engines (Chrome < 80: LG webOS 6 and earlier, Samsung before 2022) can't run the site's code:
// the chunks its loader inserts as inline <script>s use `?.`, `??`, `||=`/`&&=`/`??=` and `static {}`.
// Here, before such a script runs, we rewrite just those spots into Chrome 79 syntax (parsed with acorn),
// and add the few newer built-ins the site calls. The launcher page is plain ES5 and is left alone.
// Exposed as __vivOldTV(code) for tests; window.__vivForceOldTV = true turns it on in a modern browser.
(function () {
  'use strict';
  if (location.hostname !== 'vivarium.st' || window.__vivOldTVLoaded) return;
  window.__vivOldTVLoaded = true;
  // Some TV engines report navigator.webdriver = true (LG webOS 6 does), and the site's loader then
  // refuses to start. This is a TV, not a bot: report false, on every engine.
  try { Object.defineProperty(Navigator.prototype, 'webdriver', { get: function () { return false; }, configurable: true }); } catch (e) {}
  var modern = true;
  try { new Function('var a; return a?.b ?? 1'); } catch (e) { modern = false; }
  if (modern && !window.__vivForceOldTV) return;
  if (location.pathname === '/' && !/[?&]full=1/.test(location.search)) return;

  // --- runtime helpers used by the rewritten code -------------------------------------------------
  // A value stack lets `a ?? b` and `a?.b` evaluate `a` once without temp variables (safe with await:
  // nothing runs between a push and its pop).
  var stack = [];
  window.__v = {
    n: function (x) { stack.push(x); return x !== null && x !== undefined; },   // push, is it non-nullish?
    p: function (x) { stack.push(x); return x; },
    t: function () { return stack[stack.length - 1]; },
    o: function () { return stack.pop(); },
    d: function () { stack.pop(); },
    lo: function (obj, key, op, get) {                                            // obj[key] op= get()
      var cur = obj[key];
      if (op === '||' ? cur : op === '&&' ? !cur : cur !== null && cur !== undefined) return cur;
      return (obj[key] = get());
    }
  };

  // --- built-ins newer than Chrome 79 -------------------------------------------------------------
  function def(obj, name, fn) { if (obj && !obj[name]) Object.defineProperty(obj, name, { value: fn, writable: true, configurable: true }); }
  function at(i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return i < 0 || i >= this.length ? undefined : this[i]; }
  def(Array.prototype, 'at', at);
  def(String.prototype, 'at', at);
  if (window.Int8Array) def(Object.getPrototypeOf(Int8Array.prototype), 'at', at);
  def(Array.prototype, 'findLast', function (f, t) { for (var i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return this[i]; });
  def(Array.prototype, 'findLastIndex', function (f, t) { for (var i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return i; return -1; });
  def(Object, 'hasOwn', function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); });
  def(String.prototype, 'replaceAll', function (a, b) {
    if (a instanceof RegExp) return this.replace(a, b);
    return this.split(String(a)).join(typeof b === 'function' ? b(String(a)) : b);
  });
  if (window.crypto) def(window.crypto, 'randomUUID', function () {
    var b = crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = [].map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  });
  def(window, 'structuredClone', function clone(v, seen) {
    seen = seen || new Map();
    if (v === null || typeof v !== 'object') return v;
    if (seen.has(v)) return seen.get(v);
    var out;
    if (v instanceof Date) return new Date(v.getTime());
    if (v instanceof RegExp) return new RegExp(v.source, v.flags);
    if (ArrayBuffer.isView(v)) return new v.constructor(v);
    if (v instanceof ArrayBuffer) return v.slice(0);
    if (v instanceof Map) { out = new Map(); seen.set(v, out); v.forEach(function (x, k) { out.set(clone(k, seen), clone(x, seen)); }); return out; }
    if (v instanceof Set) { out = new Set(); seen.set(v, out); v.forEach(function (x) { out.add(clone(x, seen)); }); return out; }
    out = Array.isArray(v) ? [] : {};
    seen.set(v, out);
    Object.keys(v).forEach(function (k) { out[k] = clone(v[k], seen); });
    return out;
  });

  // The site's loader inflates each decrypted chunk with DecompressionStream (Chrome 80).
  if (!window.DecompressionStream && window.TransformStream) {
    window.DecompressionStream = function (format) {
      var parts = [], size = 0;
      var ts = new TransformStream({
        transform: function (chunk) {
          var u = chunk instanceof ArrayBuffer ? new Uint8Array(chunk) : new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
          parts.push(u); size += u.length;
        },
        flush: function (ctrl) {
          var all = new Uint8Array(size), at = 0;
          for (var i = 0; i < parts.length; i++) { all.set(parts[i], at); at += parts[i].length; }
          var f = window.__vivFflate();
          ctrl.enqueue(format === 'gzip' ? f.gunzipSync(all) : format === 'deflate' ? f.unzlibSync(all) : f.inflateSync(all));
        }
      });
      this.readable = ts.readable;
      this.writable = ts.writable;
    };
  }
  if (window.AbortSignal && window.AbortController) {
    def(AbortSignal, 'timeout', function (ms) { var c = new AbortController(); setTimeout(function () { c.abort(); }, ms); return c.signal; });
    def(AbortSignal, 'any', function (list) {
      var c = new AbortController();
      list.forEach(function (s) { if (s.aborted) c.abort(); else s.addEventListener('abort', function () { c.abort(); }); });
      return c.signal;
    });
  }

  // CSS `inset` (Chrome 87) is dropped by old engines, and the site's TV player box is
  // `position: fixed; inset: 0`: without it the video plays at 0x0. Read the site's CSS text and
  // add the same rules spelled with top/right/bottom/left, keeping their @media wrappers.
  var insetCss = null, seenCss = {};
  function expandInset(v) {
    var imp = /!important/.test(v) ? ' !important' : '';
    var p = v.replace(/!important/, '').trim().split(/\s+(?![^(]*\))/);
    var t = p[0], r = p[1] || t, b = p[2] || t, l = p[3] || r;
    return 'top:' + t + imp + ';right:' + r + imp + ';bottom:' + b + imp + ';left:' + l + imp;
  }
  function insetRules(css) {
    var out = '', i = 0, n = css.length, stack = [];
    while (i < n) {
      var open = css.indexOf('{', i), close = css.indexOf('}', i);
      if (close < 0) break;
      if (open < 0 || close < open) { if (stack.length) { stack.pop(); } i = close + 1; continue; }
      var prelude = css.slice(i, open);
      prelude = prelude.slice(prelude.lastIndexOf(';') + 1).replace(/\/\*[\s\S]*?\*\//g, '').trim();   // drop `@layer a,b;` / `@import ...;` / comments before it
      if (prelude.charAt(0) === '@') { stack.push(prelude); i = open + 1; continue; }
      var body = css.slice(open + 1, close), m = body.match(/(?:^|;)\s*inset\s*:\s*([^;]+)/);
      if (m && !/:(is|where|has)\(/.test(prelude)) {
        var rule = prelude + '{' + expandInset(m[1]) + '}';
        for (var k = stack.length - 1; k >= 0; k--) {
          if (/^@media|^@supports/.test(stack[k])) rule = stack[k] + '{' + rule + '}';
          else if (!/^@layer/.test(stack[k])) { rule = ''; break; }
        }
        out += rule + '\n';
      }
      i = close + 1;
    }
    return out;
  }
  function addCss(text) {
    var rules = insetRules(text);
    if (!rules) return;
    if (!insetCss || !insetCss.isConnected) { insetCss = document.createElement('style'); insetCss.id = 'viv-inset'; (document.head || document.documentElement).appendChild(insetCss); }
    insetCss.textContent += rules;
    if (insetCss.parentNode && insetCss.nextSibling) insetCss.parentNode.appendChild(insetCss);
  }
  function scanCss(node) {
    if (!node || node.nodeType !== 1) return;
    var list = node.matches && node.matches('link[rel~="stylesheet"],style') ? [node] : (node.querySelectorAll ? node.querySelectorAll('link[rel~="stylesheet"],style') : []);
    [].forEach.call(list, function (el) {
      if (el.id === 'viv-inset' || !el.isConnected) return;
      if (el.tagName === 'STYLE') { if (!seenCss['s' + el.textContent.length + el.textContent.slice(0, 40)]) { seenCss['s' + el.textContent.length + el.textContent.slice(0, 40)] = 1; addCss(el.textContent); } return; }
      var href = el.href;
      if (!href || seenCss[href]) return;
      seenCss[href] = 1;
      fetch(href, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(addCss, function () {});
    });
  }
  window.__vivInsetRules = insetRules;

  // --- the rewriter -------------------------------------------------------------------------------
  var NEEDS = /\?\.|\?\?|\|\|=|&&=|static\s*\{/;
  var acorn = null;

  function rewrite(code) {
    if (!NEEDS.test(code)) return code;
    if (!acorn) acorn = window.__vivAcorn();
    var ast;
    try { ast = acorn.parse(code, { ecmaVersion: 2022, sourceType: 'script', allowReturnOutsideFunction: true }); }
    catch (e) { return code; }

    // Collect the nodes to rewrite, sorted by start (outer before inner).
    var targets = [], sb = 0;
    (function walk(node) {
      if (!node || typeof node.type !== 'string') return;
      if (node.type === 'ChainExpression' || (node.type === 'LogicalExpression' && node.operator === '??') ||
          (node.type === 'AssignmentExpression' && /^(\|\||&&|\?\?)=$/.test(node.operator)) || node.type === 'StaticBlock') targets.push(node);
      for (var k in node) {
        if (k === 'type' || k === 'start' || k === 'end') continue;
        var v = node[k];
        if (v && typeof v === 'object') {
          if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) walk(v[i]); }
          else walk(v);
        }
      }
    })(ast);
    if (!targets.length) return code;
    targets.sort(function (a, b) { return a.start - b.start || b.end - a.end; });

    // Source text of [start, end) with every outermost target inside replaced by its rewrite.
    function range(start, end) {
      var out = '', pos = start, i = first(start);
      while (i < targets.length && targets[i].start < end) {
        var t = targets[i];
        if (t.start >= pos && t.end <= end) { out += code.slice(pos, t.start) + gen(t); pos = t.end; }
        i++;
      }
      return out + code.slice(pos, end);
    }
    function first(start) {   // first target index with t.start >= start
      var lo = 0, hi = targets.length;
      while (lo < hi) { var m = (lo + hi) >> 1; if (targets[m].start < start) lo = m + 1; else hi = m; }
      return lo;
    }
    function text(n) { return range(n.start, n.end); }
    function hasAwait(n) {
      var found = false;
      (function w(x) {
        if (found || !x || typeof x.type !== 'string') return;
        if (x.type === 'AwaitExpression' || x.type === 'YieldExpression') { found = true; return; }
        if (/Function/.test(x.type)) return;
        for (var k in x) { var v = x[k]; if (v && typeof v === 'object') { if (Array.isArray(v)) v.forEach(w); else w(v); } }
      })(n);
      return found;
    }

    function gen(n) {
      if (n.type === 'LogicalExpression') return '(__v.n(' + text(n.left) + ')?__v.o():(__v.d(),' + text(n.right) + '))';
      if (n.type === 'StaticBlock') {
        var body = n.body.length ? range(n.body[0].start, n.body[n.body.length - 1].end) : '';
        return 'static ["__vivStatic' + (sb++) + '"]=(()=>{' + body + '})();';
      }
      if (n.type === 'AssignmentExpression') return genAssign(n);
      return genChain(n.expression);
    }

    function genAssign(n) {
      var op = n.operator.slice(0, 2), L = n.left, R = text(n.right);
      if (L.type === 'Identifier') {
        if (op === '??') return '(__v.n(' + L.name + ')?__v.o():(__v.d(),' + L.name + '=' + R + '))';
        return '(' + L.name + op + '(' + L.name + '=' + R + '))';
      }
      var plain = L.type !== 'MemberExpression' || L.object.type === 'Super' || L.property.type === 'PrivateIdentifier' || hasAwait(n.right);
      if (plain) {   // evaluates the target twice: fine for this.x / obj.#x, which is what these are
        var lt = text(L);
        if (op === '??') return '(__v.n(' + lt + ')?__v.o():(__v.d(),' + lt + '=' + R + '))';
        return '(' + lt + op + '(' + lt + '=' + R + '))';
      }
      var key = L.computed ? text(L.property) : JSON.stringify(L.property.name);
      return '__v.lo(' + text(L.object) + ',' + key + ',"' + op + '",()=>(' + R + '))';
    }

    // a?.b.c(d)?.[e] -> base `a` + segments; each optional segment short-circuits the rest to undefined.
    function genChain(e) {
      var segs = [];
      while (e.type === 'MemberExpression' || e.type === 'CallExpression') {
        if (e.type === 'MemberExpression') { segs.unshift({ member: true, computed: e.computed, prop: e.property, optional: e.optional }); e = e.object; }
        else { segs.unshift({ member: false, args: e.arguments, optional: e.optional }); e = e.callee; }
      }
      return chain(e.type === 'Super' ? 'super' : text(e), e.type === 'Super', segs);
    }
    function seg(s) {
      if (!s.member) return '(' + s.args.map(text).join(',') + ')';
      if (s.computed) return '[' + text(s.prop) + ']';
      return '.' + (s.prop.type === 'PrivateIdentifier' ? '#' + s.prop.name : s.prop.name);
    }
    function chain(base, isSuper, segs) {
      var i = 0;
      while (i < segs.length && !segs[i].optional) i++;
      if (i === segs.length) return base + segs.map(seg).join('');
      var rest = segs.slice(i + 1);
      if (!segs[i].member && i > 0 && segs[i - 1].member && !(isSuper && i === 1)) {
        // obj.m?.(args): keep `this` = obj
        var obj = base + segs.slice(0, i - 1).map(seg).join('');
        var args = segs[i].args.map(text).join(',');
        var call = '__v.o().call(__v.o()' + (args ? ',' + args : '') + ')';
        return '(__v.p(' + obj + '),__v.n(__v.t()' + seg(segs[i - 1]) + ')?' + chain(call, false, rest) + ':(__v.d(),__v.d(),void 0))';
      }
      var pre = base + segs.slice(0, i).map(seg).join('');
      var cur = segs[i].member ? '__v.o()' + seg(segs[i]) : '__v.o()' + seg(segs[i]);
      return '(__v.n(' + pre + ')?' + chain(cur, false, rest) + ':(__v.d(),void 0))';
    }

    try { return range(0, code.length); } catch (e) { return code; }
  }
  window.__vivOldTV = rewrite;
  window.__vivOldTVStats = { scripts: 0, rewritten: 0, cached: 0, ms: 0 };

  // --- cache: rewriting the ~5 MB of site code takes ~12 s on a 2021 TV, so keep the results ----------
  // IndexedDB, keyed by a hash of the original script; loaded into memory at page start (the site's
  // loader needs a few seconds to fetch and decrypt its chunks first). Entries unused for 30 days go.
  var cache = new Map(), db = null, DAY = 864e5;
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return str.length + ':' + (h >>> 0).toString(36);
  }
  try {
    var req = indexedDB.open('vivOldTV', 1);
    req.onupgradeneeded = function () { req.result.createObjectStore('code', { keyPath: 'k' }); };
    req.onsuccess = function () {
      db = req.result;
      var store = db.transaction('code', 'readwrite').objectStore('code'), all = store.getAll();
      all.onsuccess = function () {
        all.result.forEach(function (e) {
          if (Date.now() - e.t > 30 * DAY) store.delete(e.k);
          else if (!cache.has(e.k)) cache.set(e.k, e);
        });
      };
    };
  } catch (e) {}
  function save(entry) {
    if (!db) return;
    try { db.transaction('code', 'readwrite').objectStore('code').put(entry); } catch (e) {}
  }

  // --- hook inline scripts before they run ---------------------------------------------------------
  var done = new WeakSet();
  function fixScript(s) {
    if (done.has(s) || s.src || (s.type && !/^(text|application)\/(java|ecma)script$|^module$/i.test(s.type))) return;
    done.add(s);
    var src = s.text;
    if (!src || !NEEDS.test(src)) return;
    var t0 = Date.now(), key = hash(src), hit = cache.get(key), out;
    window.__vivOldTVStats.scripts++;
    if (hit) {
      out = hit.out;
      window.__vivOldTVStats.cached++;
      if (Date.now() - hit.t > DAY) { hit.t = Date.now(); save(hit); }
    } else {
      out = rewrite(src);
      var entry = { k: key, out: out, t: Date.now() };
      cache.set(key, entry);
      save(entry);
    }
    if (out !== src) { s.text = out; window.__vivOldTVStats.rewritten++; }
    window.__vivOldTVStats.ms += Date.now() - t0;
  }
  function fixTree(node) {
    if (!node || node.nodeType !== 1 && node.nodeType !== 11) return;
    if (node.tagName === 'SCRIPT') { fixScript(node); return; }
    if (node.querySelectorAll) { var list = node.querySelectorAll('script'); for (var i = 0; i < list.length; i++) fixScript(list[i]); }
  }
  function wrap(proto, name, nodesFrom) {
    var orig = proto[name];
    if (!orig) return;
    proto[name] = function () {
      var nodes = nodesFrom(arguments);
      for (var i = 0; i < nodes.length; i++) fixTree(nodes[i]);
      return orig.apply(this, arguments);
    };
  }
  function firstArg(a) { return [a[0]]; }
  function allArgs(a) { return [].slice.call(a); }
  wrap(Node.prototype, 'appendChild', firstArg);
  wrap(Node.prototype, 'insertBefore', firstArg);
  wrap(Node.prototype, 'replaceChild', firstArg);
  ['append', 'prepend', 'before', 'after', 'replaceWith'].forEach(function (m) {
    wrap(Element.prototype, m, allArgs);
    wrap(DocumentFragment.prototype, m, allArgs);
  });
  // Scripts in the page's own HTML run as the parser meets them: catch those that were not yet run.
  new MutationObserver(function (records) {
    records.forEach(function (r) { [].forEach.call(r.addedNodes, function (n) { fixTree(n); scanCss(n); }); });
  }).observe(document.documentElement || document, { childList: true, subtree: true });
  // The site adds stylesheets while it boots (and may swap nodes we don't see): re-check every 2 s for a minute.
  var scans = 0, scanTimer = setInterval(function () {
    scanCss(document.documentElement);
    if (++scans >= 30) clearInterval(scanTimer);
  }, 2000);
  document.addEventListener('DOMContentLoaded', function () { scanCss(document.documentElement); });
})();
// TV tweaks for Vivarium on webOS. Loaded by the webOS app manager into every page of this app.
(function () {
  'use strict';
  if (location.hostname !== 'vivarium.st' || window.__rafaLoaded) return;
  window.__rafaLoaded = true;

  // 0. The site's home page is far too heavy for this TV (thousands of elements, 9000 CSS rules,
  //    1-3 s per key press). On "/" we stop the site from loading and draw our own light home screen,
  //    which opens titles straight in the site's player. "/?full=1" still opens the site's own home.
  if (location.pathname === '/' && !/[?&]full=1/.test(location.search)) {
    window.stop();
    runLauncher();
    return;
  }

  // 0b. On old TV engines (Chrome < 80) src/oldtv.js rewrites the site's code so it can run. If the
  //     player still hasn't started a video after a while, say why instead of spinning forever.
  var modern = true;
  try { new Function('var a; return a?.b ?? 1'); } catch (e) { modern = false; }
  if (!modern && /^\/[ms]\//.test(location.pathname)) {
    var chrome = (navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] || '?';
    setTimeout(function () {
      var v = document.querySelector('video');
      if (!document.body || (v && v.readyState > 0)) return;
      var box = document.createElement('div');
      box.id = 'rafa-tooold';
      box.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#0C1019;color:#fff;' +
        'font:28px/1.5 sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 160px');
      box.innerHTML = '<div style="font-size:44px;font-weight:700;margin-bottom:24px">O player não abriu nesta TV</div>' +
        '<div>O navegador interno desta TV é antigo (Chrome ' + chrome + ') e o player do site não conseguiu rodar nele.</div>' +
        '<div style="margin-top:16px">Os vídeos funcionam em TVs LG e Samsung de 2022 em diante, ou num aparelho Android TV ' +
        '(TV Box, Chromecast com Google TV, Fire TV Stick).</div>' +
        '<div style="margin-top:32px;color:#9aa3b5">Aperte Voltar para sair.</div>';
      document.body.appendChild(box);
    }, 60000);
  }

  // 1. Block Microsoft Clarity (session recorder): it observes every DOM change and costs CPU/RAM on the TV.
  var blocked = /clarity\.ms/i;
  window.clarity = function () {};
  function guard(original) {
    return function (node) {
      if (node && node.tagName === 'SCRIPT' && blocked.test(node.src || '')) return node;
      return original.apply(this, arguments);
    };
  }
  Node.prototype.appendChild = guard(Node.prototype.appendChild);
  Node.prototype.insertBefore = guard(Node.prototype.insertBefore);

  // 1b. Smaller TMDB images and lazy loading: the site requests images larger than it draws them,
  //     which costs decode time and RAM on a 2 GB TV.
  var SIZES = { w500: 'w342', w1280: 'w780', original: 'w780' };
  function shrink(url) {
    if (typeof url !== 'string') return url;
    return url.replace(/\/img\/(w500|w1280|original)\//g, function (m, size) { return '/img/' + SIZES[size] + '/'; });
  }
  var setAttr = Element.prototype.setAttribute;
  function prepImage(img) {
    if (!img.hasAttribute('loading')) setAttr.call(img, 'loading', 'lazy');
    setAttr.call(img, 'decoding', 'async');
  }
  var srcDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  Object.defineProperty(HTMLImageElement.prototype, 'src', {
    configurable: true,
    enumerable: srcDesc.enumerable,
    get: srcDesc.get,
    set: function (value) { prepImage(this); srcDesc.set.call(this, shrink(value)); }
  });
  Element.prototype.setAttribute = function (name, value) {
    if (this.tagName === 'IMG') {
      if (name === 'src') { prepImage(this); value = shrink(value); }
      else if (name === 'srcset') value = shrink(String(value));
    }
    return setAttr.call(this, name, value);
  };

  // 2. Our CSS: lighter rendering + hide the top bar while the player controls are hidden.
  var css = [
    // Lighter rendering: near-instant transitions, no shadows or ambient background layers.
    '*,*::before,*::after{transition-duration:.01s!important;transition-delay:0s!important;box-shadow:none!important;text-shadow:none!important}',
    '.moodMask{display:none!important}',
    'html{scroll-behavior:auto!important}',
    // Home page: blurred hero backdrops, gradient masks, drop-shadow filters and endless skeleton shimmers.
    '[class*="__groundImg"]{filter:brightness(.42)!important}',
    '[class*="__groundImg"]:not([class*="__groundOn"]){display:none!important}',
    '[class*="__row"],[class*="__backdropWrap"],[class*="__ground"]{-webkit-mask-image:none!important;mask-image:none!important}',
    '[class*="__logo"],[class*="__title"]{filter:none!important}',
    '[class*="__skel"]{animation:none!important}',
    // Toggled by script below (a :has() rule here would slow down every focus change).
    'html.rafa-hidetop header[class*="__topbar"]{opacity:0!important;pointer-events:none!important}'
  ].join('\n');

  function ensureStyle() {
    if (document.getElementById('rafa-tv')) return;
    var parent = document.head || document.documentElement;
    if (!parent) return;
    var style = document.createElement('style');
    style.id = 'rafa-tv';
    style.textContent = css;
    parent.appendChild(style);
  }

  // 3. The site's CSS has rules like `X:has(:focus-visible)`. On this TV each focus change then
  //    restyles the whole page (1-3 s per key press). `X:focus-within` looks the same and is cheap.
  function rewriteSelector(sel) {
    var out = '', i = 0;
    for (;;) {
      var j = sel.indexOf(':has(', i);
      if (j < 0) { out += sel.slice(i); break; }
      var depth = 0, k = j + 4;
      for (; k < sel.length; k++) {
        if (sel[k] === '(') depth++;
        else if (sel[k] === ')' && --depth === 0) break;
      }
      var inner = sel.slice(j + 5, k);
      out += sel.slice(i, j) + (/:focus/.test(inner) ? ':focus-within' : sel.slice(j, k + 1));
      i = k + 1;
    }
    return out;
  }

  function fixRules(list) {
    for (var i = list.length - 1; i >= 0; i--) {
      var rule = list[i];
      if (rule.cssRules && !rule.selectorText) { fixRules(rule.cssRules); continue; }
      var sel = rule.selectorText;
      if (!sel || sel.indexOf(':has(') < 0) continue;
      var next = rewriteSelector(sel);
      if (next === sel) continue;
      rule.selectorText = next;
      if (rule.selectorText === sel) {
        // Fallback when selectorText is read-only: replace the rule.
        var parent = rule.parentRule || rule.parentStyleSheet;
        try { parent.insertRule(next + '{' + rule.style.cssText + '}', i + 1); parent.deleteRule(i); } catch (e) {}
      }
    }
  }

  var done = new WeakSet();
  function fixSheets() {
    var sheets = document.styleSheets;
    for (var i = 0; i < sheets.length; i++) {
      var sheet = sheets[i];
      if (done.has(sheet) || (sheet.ownerNode && sheet.ownerNode.id === 'rafa-tv')) continue;
      var rules;
      try { rules = sheet.cssRules; } catch (e) { continue; } // not loaded yet or cross-origin
      if (!rules || !rules.length) continue;
      fixRules(rules);
      done.add(sheet);
    }
  }

  // 4. Hide the top bar (Back button) while a video plays with hidden controls.
  function updatePlayer() {
    var player = document.querySelector('[class*="VideoPlayer-module"][class*="__player"]');
    var hide = !!player && String(player.className).indexOf('__showCtrl') < 0;
    document.documentElement.classList.toggle('rafa-hidetop', hide);
  }

  // 5. Player seeking. The site's Left/Right handling treats quick presses as a held key and starts a
  //    runaway fast-forward that only OK stops, and every press triggers its own ~0.5 s seek on this TV.
  //    We take over Left/Right on the seek bar: presses add up and the video seeks once.
  (function () {
    if (window.__rafaSeek) return;
    window.__rafaSeek = true;
    var STEP = 10, SETTLE = 450;
    var pending = 0, timer = null, base = 0, repeats = 0, badge = null, badgeTimer = null;

    function player() { return document.querySelector('[class*="VideoPlayer-module"][class*="__player"]'); }
    function onSeekBar(p) {
      var a = document.activeElement;
      if (!a || a === document.body) return true;
      if (p.contains(a) && (a.getAttribute('aria-label') === 'Seek' || a === p)) return true;
      return false;
    }
    function fmt(s) {
      var sign = s < 0 ? '-' : '+'; s = Math.abs(s);
      return sign + (s >= 60 ? Math.floor(s / 60) + 'min ' + (s % 60 ? s % 60 + 's' : '') : s + 's');
    }
    function show(text) {
      if (!badge) {
        badge = document.createElement('div');
        badge.style.cssText = 'position:fixed;top:8%;left:50%;transform:translateX(-50%);z-index:2147483647;' +
          'background:rgba(0,0,0,.75);color:#fff;font:600 28px/1 system-ui,sans-serif;padding:14px 26px;border-radius:40px;pointer-events:none';
      }
      if (!badge.isConnected) document.documentElement.appendChild(badge);
      badge.textContent = text;
      badge.style.display = 'block';
      clearTimeout(badgeTimer);
      badgeTimer = setTimeout(function () { badge.style.display = 'none'; }, 1200);
    }
    function wake(p) {
      // A mouse move over the player shows its controls without triggering any action.
      var r = p.getBoundingClientRect();
      p.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: r.width / 2, clientY: r.height / 2 }));
    }
    function commit(video) {
      timer = null;
      if (!pending) return;
      var target = Math.max(0, Math.min(base + pending, (video.duration || Infinity) - 2));
      pending = 0; repeats = 0;
      video.currentTime = target;
    }

    window.addEventListener('keydown', function (e) {
      var dir = e.keyCode === 39 ? 1 : e.keyCode === 37 ? -1 : 0;
      if (!dir) return;
      var p = player(), video = p && p.querySelector('video');
      if (!video || !onSeekBar(p)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!pending && !timer) base = video.currentTime;
      repeats = e.repeat ? repeats + 1 : 0;
      // Holding the key speeds up: 10 s, then 20 s, then 30 s per repeat.
      var step = repeats > 30 ? 30 : repeats > 12 ? 20 : STEP;
      pending += dir * step;
      show(fmt(pending));
      wake(p);
      clearTimeout(timer);
      timer = setTimeout(function () { commit(video); }, e.repeat ? SETTLE * 2 : SETTLE);
    }, true);

    window.addEventListener('keyup', function (e) {
      if (e.keyCode !== 39 && e.keyCode !== 37) return;
      var p = player();
      if (p && p.querySelector('video') && onSeekBar(p)) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  })();

  function tick() { ensureStyle(); fixSheets(); }
  tick();
  document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);
  // Stylesheets are added as the single-page app navigates; catch them as they load.
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'LINK') fixSheets(); }, true);
  // The root element may not exist yet this early: watch it once it does.
  (function watchRoot() {
    if (!document.documentElement) { setTimeout(watchRoot, 50); return; }
    new MutationObserver(tick).observe(document.documentElement, { childList: true, subtree: false });
  })();
  setInterval(tick, 1500);
  setInterval(updatePlayer, 400);



  // ---------------------------------------------------------------------------------------------
  // Light app screens (home, movies, series, services, search, details, episodes) built from TMDB,
  // the same catalog the site uses. Only the player is the site's own page.
  function runLauncher() {
    var KEY = '1166badd8fe4648ccee775ca7d20df89'.split('').reverse().join('');
    var API = 'https://api.themoviedb.org/3';
    var IMG = 'https://image.tmdb.org/t/p/';
    var CW = 180, GAP = 24, RH = 372, LEFT = 96, VIEW_W = 1920 - LEFT * 2, EP_H = 92;
    var CACHE_KEY = 'rafa_lite_v2', NAV_KEY = 'rafa_lite_nav', CACHE_TTL = 6 * 3600e3;
    var LIST_KEY = 'rafa_lite_list', RECENT_KEY = 'rafa_lite_recent', PERS_KEY = 'rafa_lite_pers';
    var GENRES = { 28: 'Ação', 12: 'Aventura', 16: 'Animação', 35: 'Comédia', 80: 'Crime', 99: 'Documentário',
      18: 'Drama', 10751: 'Família', 14: 'Fantasia', 36: 'História', 27: 'Terror', 10402: 'Música', 9648: 'Mistério',
      10749: 'Romance', 878: 'Ficção científica', 53: 'Suspense', 10752: 'Guerra', 37: 'Faroeste', 10759: 'Ação e aventura',
      10765: 'Sci-fi e fantasia', 10768: 'Guerra e política', 10764: 'Reality', 10762: 'Infantil', 10766: 'Novela',
      10763: 'Notícias', 10767: 'Talk show', 10770: 'Filme de TV' };
    var POP = 'sort_by=popularity.desc&vote_count.gte=20';
    function dm(q) { return { path: '/discover/movie', q: POP + '&' + q, kind: 'movie' }; }
    function dt(q) { return { path: '/discover/tv', q: POP + '&' + q, kind: 'tv' }; }
    function prov(id) { return 'watch_region=BR&with_watch_providers=' + id; }
    var SERVICES = [[8, 'Netflix'], [119, 'Prime Video'], [337, 'Disney+'], [1899, 'Max'], [350, 'Apple TV+'],
      [307, 'Globoplay'], [531, 'Paramount+'], [283, 'Crunchyroll']];
    // Each tab is a list of rows: [id, title, source]. Sources "continue", "top", "list" and "new" are local
    // lists; the Início rows are built by homeDefs() because some depend on what you watched.
    var HOME = {
      trend: ['trend', 'Em alta hoje', { path: '/trending/all/day' }],
      np: ['np', 'Lançamentos', { path: '/movie/now_playing', q: 'region=BR', kind: 'movie' }],
      pm: ['pm', 'Filmes populares', { path: '/movie/popular', q: 'region=BR', kind: 'movie' }],
      ps: ['ps', 'Séries populares', { path: '/tv/popular', kind: 'tv' }],
      bm: ['bm', 'Filmes nacionais', dm('with_origin_country=BR')],
      bs: ['bs', 'Séries nacionais', dt('with_origin_country=BR')]
    };
    // "Tema do dia": two themed rows a day, like the site's own. Natal only in December, and then always.
    function kw(id, kind) {
      return { path: '/discover/' + (kind || 'movie'), q: 'sort_by=popularity.desc&vote_count.gte=' + (kind ? 30 : 100) + '&with_keywords=' + id, kind: kind || 'movie' };
    }
    function decade(y) {
      return { path: '/discover/movie', q: 'sort_by=popularity.desc&vote_count.gte=300&primary_release_date.gte=' + y + '-01-01&primary_release_date.lte=' + (y + 9) + '-12-31', kind: 'movie' };
    }
    var XMAS = ['natal', 'Filmes de Natal', kw(207317)];
    var THEMES = [
      ['tempo', 'Viagem no tempo', kw(4379)], ['vinganca', 'Vingança', kw(9748)], ['sitcom', 'Sitcoms', kw(193171, 'tv')],
      ['80s', 'Filmes dos anos 80', decade(1980)], ['90s', 'Filmes dos anos 90', decade(1990)], ['assalto', 'Assaltos', kw(10051)],
      ['zumbi', 'Zumbis', kw(12377)], ['heroi', 'Super-heróis', kw(9715)], ['real', 'Baseados em fatos reais', kw(9672)],
      ['espaco', 'No espaço', kw(9882)], ['serial', 'Serial killers', kw(10714)], ['distopia', 'Distopias', kw(4565)],
      ['sobrev', 'Sobrevivência', kw(10349)], ['luta', 'Artes marciais', kw(779)], ['estrada', 'Pé na estrada', kw(7312)],
      ['dino', 'Dinossauros', kw(12616)], ['ia', 'Inteligência artificial', kw(310)], ['espiao', 'Espiões', kw(470)],
      ['vampiro', 'Vampiros', kw(3133)], ['casa', 'Casas mal-assombradas', kw(3358)], ['apocal', 'Pós-apocalipse', kw(4458)],
      ['alien', 'Invasão alienígena', kw(14909)], ['mafia', 'Máfia', kw(10391)], ['crescer', 'Amadurecimento', kw(10683)],
      ['esporte', 'Esportes', kw(6075)]
    ];
    function themesOfDay() {
      var now = new Date(), day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60e3) / 86400e3), n = THEMES.length;
      var a = THEMES[day % n], b = THEMES[(day * 7 + 3) % n];
      if (b === a) b = THEMES[(day + 1) % n];
      return now.getMonth() === 11 ? [XMAS, a] : [a, b];
    }
    var TABS = {
      home: [],
      movies: [
        ['m-pop', 'Populares', { path: '/movie/popular', q: 'region=BR', kind: 'movie' }],
        ['m-now', 'Nos cinemas', { path: '/movie/now_playing', q: 'region=BR', kind: 'movie' }],
        ['m-up', 'Em breve', { path: '/movie/upcoming', q: 'region=BR', kind: 'movie' }],
        ['m-top', 'Mais bem avaliados', { path: '/movie/top_rated', kind: 'movie' }],
        ['m-anime', 'Animes', dm('with_genres=16&with_original_language=ja')],
        ['m-28', 'Ação', dm('with_genres=28')], ['m-35', 'Comédia', dm('with_genres=35')],
        ['m-27', 'Terror', dm('with_genres=27')], ['m-878', 'Ficção científica', dm('with_genres=878')],
        ['m-53', 'Suspense', dm('with_genres=53')], ['m-18', 'Drama', dm('with_genres=18')],
        ['m-10749', 'Romance', dm('with_genres=10749')], ['m-16', 'Animação', dm('with_genres=16')],
        ['m-10751', 'Família', dm('with_genres=10751')], ['m-80', 'Crime', dm('with_genres=80')],
        ['m-99', 'Documentário', dm('with_genres=99')], ['m-br', 'Nacionais', dm('with_origin_country=BR')]
      ],
      series: [
        ['s-pop', 'Populares', { path: '/tv/popular', kind: 'tv' }],
        ['s-air', 'No ar', { path: '/tv/on_the_air', kind: 'tv' }],
        ['s-top', 'Mais bem avaliadas', { path: '/tv/top_rated', kind: 'tv' }],
        ['s-anime', 'Animes', dt('with_genres=16&with_original_language=ja')],
        ['s-asia', 'Dramas asiáticos', dt('with_genres=18&without_genres=16&with_origin_country=KR%7CJP%7CCN%7CTW%7CTH')],
        ['s-10759', 'Ação e aventura', dt('with_genres=10759')], ['s-35', 'Comédia', dt('with_genres=35')],
        ['s-18', 'Drama', dt('with_genres=18')], ['s-80', 'Crime', dt('with_genres=80')],
        ['s-10765', 'Sci-fi e fantasia', dt('with_genres=10765')], ['s-9648', 'Mistério', dt('with_genres=9648')],
        ['s-16', 'Animação', dt('with_genres=16')], ['s-10764', 'Reality', dt('with_genres=10764')],
        ['s-99', 'Documentário', dt('with_genres=99')], ['s-10762', 'Infantil', dt('with_genres=10762')],
        ['s-br', 'Nacionais', dt('with_origin_country=BR')]
      ],
      services: [],
      explore: []
    };
    SERVICES.forEach(function (s) {
      TABS.services.push(['v' + s[0] + 's', s[1] + ' · Séries', dt(prov(s[0]))]);
      TABS.services.push(['v' + s[0] + 'm', s[1] + ' · Filmes', dm(prov(s[0]))]);
    });
    var TAB_BTNS = [['search', 'Buscar'], ['home', 'Início'], ['movies', 'Filmes'], ['series', 'Séries'],
      ['services', 'Serviços'], ['explore', 'Explorar'], ['full', 'Site completo']];
    var MOVIE_GENRES = [28, 12, 16, 35, 80, 99, 18, 10751, 14, 36, 27, 10402, 9648, 10749, 878, 53, 10752, 37, 10770];
    var TV_GENRES = [10759, 16, 35, 80, 99, 18, 10751, 10762, 9648, 10763, 10764, 10765, 10766, 10767, 10768, 37];
    var SORTS = [['popularity.desc', 'Populares'], ['vote_average.desc', 'Mais bem avaliados'], ['date.desc', 'Mais recentes'], ['vote_count.desc', 'Mais votados']];

    var STYLE = [
      'html,body{margin:0;height:100%;background:#0b0f17;color:#fff;overflow:hidden}',
      'body{font-family:"LG Smart UI",Roboto,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;cursor:default}',
      '#lt{position:fixed;left:0;top:0;width:1920px;height:1080px;overflow:hidden}',
      '#lt-bg{position:absolute;right:0;top:0;width:1340px;height:754px}',
      '#lt-bg img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s;will-change:opacity}',
      '#lt-bg img.on{opacity:.6}',
      '#lt-shade{position:absolute;left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0b0f17 28%,rgba(11,15,23,.75) 48%,rgba(11,15,23,0) 75%),linear-gradient(0deg,#0b0f17 34%,rgba(11,15,23,0) 62%),linear-gradient(180deg,rgba(11,15,23,.7) 0,rgba(11,15,23,0) 140px)}',
      '#lt-top{position:absolute;left:96px;right:96px;top:36px;height:64px;display:flex;align-items:center;gap:12px}',
      '#lt-brand{font-size:34px;font-weight:700;margin-right:auto;letter-spacing:.5px}',
      '.bt{font-size:25px;line-height:34px;border-radius:32px;padding:12px 26px;color:#c9d1e0}',
      '.bt.sel{color:#fff;background:rgba(255,255,255,.14)}',
      '.bt.f{background:#fff;color:#0b0f17}',
      '#lt-hero{position:absolute;left:96px;top:150px;width:900px;height:250px;overflow:hidden}',
      '#lt-hero h1{font-size:52px;line-height:62px;margin:0 0 8px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#lt-meta,#lt-psub{font-size:24px;line-height:32px;color:#c9d1e0;margin-bottom:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#lt-desc,#lt-pdesc{font-size:24px;line-height:34px;color:#dfe5ef;margin:0;max-height:102px;overflow:hidden}',
      '#lt-q{display:none;position:absolute;left:96px;top:150px;width:1100px;box-sizing:border-box;font:inherit;font-size:38px;padding:16px 28px;border-radius:16px;border:3px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;outline:none}',
      '#lt-q.f{border-color:#fff}',
      '#lt-msg{position:absolute;left:96px;top:290px;font-size:28px;color:#c9d1e0}',
      '#lt.search #lt-q{display:block}',
      '#lt.search #lt-hero{top:262px;height:110px}',
      '#lt.search #lt-desc{display:none}',
      '#lt-filters{display:none;position:absolute;left:96px;right:96px;top:140px;gap:14px}',
      '#lt.explore #lt-filters{display:flex}',
      '#lt.explore #lt-hero{top:262px;height:150px}',
      '#lt.explore #lt-desc{max-height:68px}',
      '#lt-filters .chip{padding:12px 20px;font-size:23px}',
      '#lt-filters .chip span{color:#9aa6bb;margin-right:8px}',
      '#lt-filters .chip.f span{color:#3a4458}',
      '#lt-pick{position:fixed;left:0;top:0;width:1920px;height:1080px;background:rgba(11,15,23,.92);display:none;z-index:6}',
      '#lt-pick.on{display:block}',
      '#lt-pick h2{position:absolute;left:660px;top:60px;margin:0;font-size:36px}',
      '#lt-pwin{position:absolute;left:660px;top:130px;width:600px;height:880px;overflow:hidden}',
      '#lt-plist{transition:transform .2s ease-out;will-change:transform}',
      '#lt-plist .epi.sel{color:#7cecd6}',
      '#lt-plist .epi.sel.f{color:#0b0f17;font-weight:700}',
      '#lt-rows{position:absolute;left:0;top:430px;width:1920px;height:650px;overflow:hidden}',
      '#lt-inner{will-change:transform;transition:transform .2s ease-out}',
      '.row{height:' + RH + 'px}',
      '.row h2{margin:0 0 16px ' + LEFT + 'px;font-size:30px;font-weight:600;height:40px;line-height:40px}',
      '.track{display:flex;padding-left:' + LEFT + 'px;will-change:transform;transition:transform .2s ease-out}',
      '.c{flex:0 0 ' + CW + 'px;width:' + CW + 'px;height:270px;margin-right:' + GAP + 'px;border-radius:10px;overflow:hidden;background:#1a2130;position:relative;transition:transform .15s ease-out}',
      '.c img{width:100%;height:100%;object-fit:cover;display:block}',
      '.c.f{transform:scale(1.08);outline:4px solid #fff;outline-offset:2px;z-index:1}',
      '.c .nm{position:absolute;left:12px;right:12px;top:16px;font-size:22px;line-height:28px;color:#dfe5ef}',
      '.c .ep{position:absolute;left:8px;top:8px;background:rgba(0,0,0,.78);font-size:20px;padding:3px 10px;border-radius:6px}',
      '.c .pb{position:absolute;left:10px;right:10px;bottom:10px;height:6px;background:rgba(255,255,255,.3);border-radius:3px;overflow:hidden}',
      '.c .pb i{display:block;height:100%;background:#7cecd6}',
      '.c .wk{position:absolute;right:8px;top:8px;width:36px;height:36px;line-height:36px;text-align:center;border-radius:18px;background:rgba(0,0,0,.78);color:#7cecd6;font-size:22px}',
      '.row h2 .cap{color:#9aa6bb;font-weight:400;margin-left:16px}',
      '#lt-load{position:fixed;left:0;top:0;width:1920px;height:1080px;background:rgba(11,15,23,.88);display:none;align-items:center;justify-content:center;font-size:40px;z-index:5}',
      '#lt-load.on{display:flex}',
      '#lt-panel{position:fixed;left:0;top:0;width:1920px;height:1080px;background:#0b0f17;display:none;z-index:4;overflow:hidden}',
      '#lt-panel.on{display:block}',
      '#lt-pbg{position:absolute;right:0;top:0;width:1340px;height:754px;object-fit:cover;opacity:.4}',
      '#lt-pshade{position:absolute;left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0b0f17 30%,rgba(11,15,23,0) 80%),linear-gradient(0deg,#0b0f17 30%,rgba(11,15,23,0) 70%)}',
      '#lt-pbody{position:absolute;left:0;right:0;top:56px;bottom:0;overflow:hidden}',
      '#lt-pscroll{padding:0 96px;transition:transform .2s ease-out;will-change:transform}',
      '#lt-pphoto{float:right;width:200px;height:300px;object-fit:cover;border-radius:12px;margin-left:48px;display:none}',
      '#lt-prows{margin:34px -96px 0;clear:both}',
      '#lt-pbody h1{font-size:50px;line-height:60px;margin:0 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:1200px}',
      '#lt-pdesc{max-width:1000px;margin-bottom:26px}',
      '.prow{display:flex;gap:16px;height:60px;white-space:nowrap}',
      '#lt-pbtns{margin-bottom:22px}',
      '#lt-sw{overflow:hidden;height:64px}',
      '#lt-seasons{transition:transform .2s ease-out}',
      '.chip{flex:0 0 auto;font-size:25px;line-height:36px;padding:12px 26px;border-radius:30px;background:rgba(255,255,255,.12)}',
      '.chip.sel{background:rgba(255,255,255,.3)}',
      '.chip.f{background:#fff;color:#0b0f17}',
      '#lt-eps{position:relative;height:' + (6 * EP_H) + 'px;overflow:hidden;margin-top:14px}',
      '#lt-eplist{transition:transform .2s ease-out;will-change:transform}',
      '.epi{height:' + EP_H + 'px;display:flex;align-items:center;gap:24px;padding:0 24px;border-radius:12px;font-size:28px;box-sizing:border-box}',
      '.epi .n{width:70px;color:#9aa6bb;font-size:26px}',
      '.epi .t{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.epi .d{color:#9aa6bb;font-size:22px}',
      '.epi .w{color:#7cecd6;font-size:24px;width:30px}',
      '.epi.f{background:#fff;color:#0b0f17}',
      '.epi.f .n,.epi.f .d{color:#3a4458}',
      '.epi.f .w{color:#0a8a72}'
    ].join('\n');

    // --- helpers -------------------------------------------------------------------------------
    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function readJSON(key, store) {
      try { return JSON.parse((store || localStorage).getItem(key)); } catch (e) { return null; }
    }
    function slug(t) {
      return String(t || 'x').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
    }
    function tm(path, q) {
      return fetch(API + path + '?language=pt-BR&api_key=' + KEY + (q ? '&' + q : ''))
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    }
    // Same request, same answer for this visit: going back to a page doesn't wait for the network again.
    var memo = {};
    function tmc(path, q) {
      var k = path + '?' + (q || '');
      return memo[k] || (memo[k] = tm(path, q).catch(function (e) { delete memo[k]; throw e; }));
    }
    function itemKey(it) { return it.kind + ':' + it.tmdb; }
    function clock(s) {
      s = Math.floor(s); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
      return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x;
    }

    // --- data ----------------------------------------------------------------------------------
    function fromTmdb(t, kind) {
      kind = kind || t.media_type;
      if (!t || (kind !== 'movie' && kind !== 'tv')) return null;
      var genres = (t.genre_ids || t.genres || []).map(function (g) {
        return g && typeof g === 'object' ? g.name || GENRES[g.id] : GENRES[g];
      }).filter(Boolean).slice(0, 3);
      return {
        kind: kind, tmdb: t.id, title: t.title || t.name || '',
        year: String(t.release_date || t.first_air_date || '').slice(0, 4),
        rating: t.vote_average ? Number(t.vote_average).toFixed(1) : '', genres: genres,
        overview: String(t.overview || '').slice(0, 400),
        poster: t.poster_path ? IMG + 'w342' + t.poster_path : '',
        backdrop: t.backdrop_path ? IMG + 'w1280' + t.backdrop_path : ''
      };
    }
    function progressOf(kind, tmdb) {
      return (readJSON('vivarium_progress') || {})[kind + '-' + tmdb] || null;
    }
    // Last episode opened for a series: the site keeps it in "vivarium_watched" as {"tv-ID": {"S-E": time}}.
    function watchedOf(tmdb) { return (readJSON('vivarium_watched') || {})['tv-' + tmdb] || {}; }
    function lastEpisode(tmdb) {
      var p = progressOf('tv', tmdb);
      if (p && p.season) return { season: p.season, episode: p.episode };
      var w = watchedOf(tmdb), best = null, bestAt = 0;
      for (var k in w) if (w[k] > bestAt) { bestAt = w[k]; best = k; }
      var m = best && /^(\d+)-(\d+)$/.exec(best);
      return m ? { season: +m[1], episode: +m[2] } : null;
    }
    function continueItems() {
      var hist = readJSON('vivarium_history') || [], out = [];
      hist.slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); }).forEach(function (h) {
        var it = fromTmdb(h, h.media_type);
        if (!it) return;
        var p = it.kind === 'movie' ? progressOf('movie', it.tmdb) : null;
        if (p && p.duration) {
          if (p.time / p.duration > 0.95) return; // already finished
          it.progress = Math.max(0.03, p.time / p.duration);
        }
        var last = it.kind === 'tv' ? lastEpisode(it.tmdb) : null;
        if (last) { it.season = last.season; it.episode = last.episode; }
        it.resume = true;
        out.push(it);
      });
      return out.slice(0, 20);
    }
    function topItems() {
      var top = readJSON('viv_tophere');
      if (!top || !top.items || Date.now() - (top.t || 0) > 3 * 86400e3) return [];
      return top.items.map(function (t) { return fromTmdb(t, t.media_type); }).filter(Boolean).slice(0, 10);
    }

    // People (search results, Elenco, a person's page) are cards too, with kind "person".
    var DEPT = { Acting: 'Atuação', Directing: 'Direção', Writing: 'Roteiro', Production: 'Produção', Creator: 'Criação' };
    function personItem(p, role) {
      return { kind: 'person', tmdb: p.id, title: p.name || '', role: role || DEPT[p.known_for_department] || '',
        poster: p.profile_path ? IMG + 'w185' + p.profile_path : '', overview: '', genres: [], backdrop: '' };
    }
    // A person's titles, best known first: acting and directing together, without talk shows, news,
    // appearances as themselves or one-off guest roles in a series.
    var NOT_WORK = /\b(self|himself|herself|themselves|ele mesmo|ela mesma|host|apresentador|apresentadora)\b/i;
    function personTitles(j) {
      var seen = {}, out = [];
      function add(c, minEps) {
        var g = c.genre_ids || [];
        if (g.indexOf(10767) >= 0 || g.indexOf(10763) >= 0) return;
        if (c.media_type === 'tv' && (c.episode_count || 0) < minEps) return;
        var it = fromTmdb(c, c.media_type);
        if (!it || !it.poster || seen[itemKey(it)]) return;
        seen[itemKey(it)] = 1;
        it.pop = c.popularity || 0;
        out.push(it);
      }
      (j.cast || []).forEach(function (c) { if (!NOT_WORK.test(c.character || '')) add(c, 3); });
      (j.crew || []).forEach(function (c) { if (c.job === 'Director') add(c, 3); else if (c.job === 'Creator') add(c, 0); });
      return out.sort(function (a, b) { return b.pop - a.pop; });
    }

    // "Assistir" means pressing play, even without finishing: anything in the site's history, progress or episode marks.
    function watchedSet() {
      var s = {};
      (readJSON('vivarium_history') || []).forEach(function (h) {
        if (h && h.id && (h.media_type === 'movie' || h.media_type === 'tv')) s[h.media_type + ':' + h.id] = 1;
      });
      var p = readJSON('vivarium_progress') || {}, w = readJSON('vivarium_watched') || {};
      Object.keys(p).concat(Object.keys(w)).forEach(function (k) {
        var m = /^(movie|tv)-(\d+)$/.exec(k);
        if (m) s[m[1] + ':' + m[2]] = 1;
      });
      return s;
    }
    var SEEN = {};

    // Minha lista and Abertos recentemente live only in this TV (the site keeps no list).
    function keepItem(it) {
      return { kind: it.kind, tmdb: it.tmdb, title: it.title, year: it.year, rating: it.rating, genres: it.genres,
        overview: String(it.overview || '').slice(0, 300), poster: it.poster, backdrop: it.backdrop, at: Date.now() };
    }
    function writeJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
    function finished(it, prog) {
      var p = it.kind === 'movie' && (prog || readJSON('vivarium_progress') || {})['movie-' + it.tmdb];
      return !!(p && p.duration && p.time / p.duration > 0.95);
    }
    // Newest first; a movie you finished leaves the list by itself.
    function listItems() {
      var l = readJSON(LIST_KEY) || [], prog = readJSON('vivarium_progress') || {};
      var kept = l.filter(function (it) { return !finished(it, prog); });
      if (kept.length !== l.length) writeJSON(LIST_KEY, kept);
      return kept.slice().sort(function (a, b) { return b.at - a.at; });
    }
    function inList(it) { return (readJSON(LIST_KEY) || []).some(function (x) { return itemKey(x) === itemKey(it); }); }
    function toggleList(it) {
      var k = itemKey(it), l = readJSON(LIST_KEY) || [], had = l.some(function (x) { return itemKey(x) === k; });
      l = l.filter(function (x) { return itemKey(x) !== k; });
      if (!had) l.push(keepItem(it));
      writeJSON(LIST_KEY, l.slice(-200));
      return !had;
    }
    function pushRecent(it) {
      var l = (readJSON(RECENT_KEY) || []).filter(function (x) { return itemKey(x) !== itemKey(it); });
      l.unshift(keepItem(it));
      writeJSON(RECENT_KEY, l.slice(0, 20));
    }
    function recentItems() { return readJSON(RECENT_KEY) || []; }

    // --- personal rows: Porque você assistiu, Mais de (pessoa), Novos episódios ---------------------------
    function histList() {
      var seen = {}, out = [];
      (readJSON('vivarium_history') || []).slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); }).forEach(function (h) {
        var kind = h && (h.media_type === 'tv' || h.media_type === 'movie') ? h.media_type : null;
        if (!kind || !h.id || seen[kind + h.id]) return;
        seen[kind + h.id] = 1;
        out.push({ kind: kind, tmdb: h.id, title: h.title || h.name || '' });
      });
      return out;
    }
    // Per series: when you last watched it and the furthest episode you opened.
    function seriesWatch() {
      var w = readJSON('vivarium_watched') || {}, out = {};
      Object.keys(w).forEach(function (k) {
        var m = /^tv-(\d+)$/.exec(k);
        if (!m) return;
        var o = { at: 0, s: 0, e: 0 };
        for (var se in w[k]) {
          var x = /^(\d+)-(\d+)$/.exec(se);
          if (w[k][se] > o.at) o.at = w[k][se];
          if (x && (+x[1] > o.s || (+x[1] === o.s && +x[2] > o.e))) { o.s = +x[1]; o.e = +x[2]; }
        }
        out[m[1]] = o;
      });
      return out;
    }
    function persSig() {
      var sw = seriesWatch(), last = 0;
      for (var id in sw) if (sw[id].at > last) last = sw[id].at;
      return histList().slice(0, 8).map(function (h) { return h.kind + h.tmdb; }).join(',') + '|' + last;
    }
    var pers = readJSON(PERS_KEY);
    function persFresh() { return !!(pers && pers.sig === persSig() && Date.now() - pers.t < CACHE_TTL); }
    function newEpisodeItems() { return (pers && pers.newEps) || []; }

    function computePersonal() {
      var hist = histList(), sw = seriesWatch(), sig = persSig(), list = hist.slice(0, 8);
      Object.keys(sw).sort(function (a, b) { return sw[b].at - sw[a].at; }).slice(0, 6).forEach(function (id) {
        if (!list.some(function (h) { return h.kind === 'tv' && String(h.tmdb) === id; })) list.push({ kind: 'tv', tmdb: +id, title: '', extra: true });
      });
      return Promise.all(list.map(function (h) {
        return tmc('/' + h.kind + '/' + h.tmdb, 'append_to_response=credits').then(function (d) { return { h: h, d: d }; }, function () { return null; });
      })).then(function (res) {
        res = res.filter(Boolean);
        var out = { t: Date.now(), sig: sig, bya: [], person: null, newEps: [] }, fams = {}, count = {}, names = {}, first = {}, n = 0;
        res.forEach(function (x) {
          if (x.h.extra) return;
          // Porque você assistiu: the 2 latest different titles; two movies of one franchise count as one.
          var fam = x.d.belongs_to_collection ? 'c' + x.d.belongs_to_collection.id : x.h.kind + x.h.tmdb;
          if (out.bya.length < 2 && !fams[fam]) {
            fams[fam] = 1;
            out.bya.push({ kind: x.h.kind, tmdb: x.h.tmdb, title: x.d.title || x.d.name || x.h.title });
          }
          // Mais de: who repeats most in what you watched (main cast, direction, creation); ties go to the latest.
          var c = x.d.credits || {}, here = {};
          (c.cast || []).filter(function (p) { return p.order < 5; })
            .concat((c.crew || []).filter(function (p) { return p.job === 'Director'; }), x.d.created_by || [])
            .forEach(function (p) {
              if (here[p.id] || !p.profile_path) return;
              here[p.id] = 1;
              count[p.id] = (count[p.id] || 0) + 1;
              names[p.id] = p.name;
              if (first[p.id] == null) first[p.id] = n++;
            });
        });
        var best = null;
        Object.keys(count).forEach(function (id) {
          if (!best || count[id] > count[best] || (count[id] === count[best] && first[id] < first[best])) best = id;
        });
        if (best) out.person = { id: +best, name: names[best] };
        // Novos episódios: an episode came out after the last time you watched the series, and you haven't opened it.
        var off = new Date().getTimezoneOffset() * 60e3;
        res.forEach(function (x) {
          var w = sw[x.h.tmdb], le = x.d.last_episode_to_air;
          if (x.h.kind !== 'tv' || !w || !w.at || !le || !le.air_date) return;
          var day = new Date(w.at - off).toISOString().slice(0, 10);
          var ahead = le.season_number > w.s || (le.season_number === w.s && le.episode_number > w.e);
          var it = fromTmdb(x.d, 'tv');
          if (le.air_date >= day && ahead && it && it.poster) {
            it = keepItem(it);
            it.badge = 'Novo T' + le.season_number + ':E' + le.episode_number;
            it.air = le.air_date;
            out.newEps.push(it);
          }
        });
        out.newEps.sort(function (a, b) { return a.air < b.air ? 1 : -1; });
        pers = out;
        writeJSON(PERS_KEY, out);
        return out;
      });
    }

    function homeDefs() {
      var th = themesOfDay(), bya = (pers && pers.bya) || [], who = pers && pers.person;
      function because(b) {
        return ['bya-' + b.kind + b.tmdb, 'Porque você assistiu ' + b.title, { path: '/' + b.kind + '/' + b.tmdb + '/recommendations', kind: b.kind, hideWatched: true }];
      }
      var out = [['continue', 'Continuar assistindo', 'continue'], ['list', 'Minha lista', 'list'], ['new', 'Novos episódios', 'new'],
        ['top', 'Top 10 no Brasil hoje', 'top'], HOME.trend];
      if (bya[0]) out.push(because(bya[0]));
      out.push(['th-' + th[0][0], th[0][1], th[0][2]], HOME.np);
      if (who) out.push(['per-' + who.id, 'Mais de ' + who.name, { person: who.id }]);
      out.push(HOME.pm, HOME.ps);
      if (bya[1]) out.push(because(bya[1]));
      out.push(['th-' + th[1][0], th[1][1], th[1][2]], HOME.bm, HOME.bs);
      return out;
    }
    function defsOf(name) { return name === 'home' ? homeDefs() : TABS[name]; }

    var cache = readJSON(CACHE_KEY) || {};
    function saveCache() {
      for (var id in cache) if (Date.now() - cache[id].t > CACHE_TTL) delete cache[id];
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); }
      catch (e) { cache = {}; try { localStorage.removeItem(CACHE_KEY); } catch (e2) {} }
    }
    function cachedRow(id) {
      var c = cache[id];
      return c && Date.now() - c.t < CACHE_TTL ? c.items : null;
    }
    function fetchRow(id, src) {
      var p = src.person
        ? tm('/person/' + src.person + '/combined_credits').then(function (j) { return personTitles(j).slice(0, 30); })
        : tm(src.path, src.q).then(function (j) {
          return (j.results || []).map(function (t) { return fromTmdb(t, src.kind); }).filter(function (it) { return it && it.poster; });
        });
      return p.then(function (items) { cache[id] = { t: Date.now(), items: items }; return items; });
    }
    function localItems(src) {
      return src === 'continue' ? continueItems() : src === 'top' ? topItems() : src === 'list' ? listItems()
        : src === 'new' ? newEpisodeItems() : null;
    }
    function rowsOf(tab) {
      var out = [], seen = watchedSet();
      defsOf(tab).forEach(function (d) {
        var items = localItems(d[2]) || cachedRow(d[0]) || [];
        if (d[2] && d[2].hideWatched) items = items.filter(function (it) { return !seen[itemKey(it)]; });
        if (items.length) out.push({ id: d[0], title: d[1], items: items });
      });
      return out;
    }
    function missingRows(tab) {
      return defsOf(tab).filter(function (d) { return typeof d[2] === 'object' && !cachedRow(d[0]); });
    }

    // --- page skeleton -----------------------------------------------------------------------------
    var html = document.documentElement;
    if (!html) { html = document.createElement('html'); document.appendChild(html); }
    html.setAttribute('lang', 'pt-BR');
    html.innerHTML = '<head><meta charset="utf-8"><title>Vivarium</title></head><body></body>';
    var styleEl = document.createElement('style');
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);
    document.body.innerHTML =
      '<div id="lt">' +
        '<div id="lt-bg"><img alt=""><img alt=""></div><div id="lt-shade"></div>' +
        '<div id="lt-top"><div id="lt-brand">Vivarium</div>' +
          TAB_BTNS.map(function (b) { return '<div class="bt" data-act="' + b[0] + '">' + b[1] + '</div>'; }).join('') + '</div>' +
        '<input id="lt-q" type="text" placeholder="Buscar filmes, séries e pessoas" autocomplete="off">' +
        '<div id="lt-hero"><h1></h1><div id="lt-meta"></div><p id="lt-desc"></p></div>' +
        '<div id="lt-filters"></div><div id="lt-msg"></div>' +
        '<div id="lt-rows"><div id="lt-inner"></div></div>' +
      '</div>' +
      '<div id="lt-panel"><img id="lt-pbg" alt=""><div id="lt-pshade"></div><div id="lt-pbody"><div id="lt-pscroll">' +
        '<img id="lt-pphoto" alt=""><h1></h1><div id="lt-psub"></div><p id="lt-pdesc"></p><div class="prow" id="lt-pbtns"></div>' +
        '<div id="lt-sw"><div class="prow" id="lt-seasons"></div></div>' +
        '<div id="lt-eps"><div id="lt-eplist"></div></div><div id="lt-prows"></div></div></div></div>' +
      '<div id="lt-pick"><h2></h2><div id="lt-pwin"><div id="lt-plist"></div></div></div>' +
      '<div id="lt-load"></div>';

    function $(id) { return document.getElementById(id); }
    var app = $('lt'), inner = $('lt-inner'), heroTitle = document.querySelector('#lt-hero h1');
    var heroMeta = $('lt-meta'), heroDesc = $('lt-desc'), msg = $('lt-msg'), load = $('lt-load'), q = $('lt-q');
    var bgImgs = document.querySelectorAll('#lt-bg img'), bgOn = 0, bgTimer = null, bgUrl = '';
    var topBtns = document.querySelectorAll('#lt-top .bt');

    // --- rows ----------------------------------------------------------------------------------------
    var rows = [], area = 'rows', r = 0, topIdx = 1, mode = 'home', tab = 'home', P = null, tabSeq = 0;

    function buildRow(d, box) {
      var row = el('div', 'row'), track = el('div', 'track'), h2 = el('h2', null, d.title), cap = el('span', 'cap');
      var rec = { id: d.id, title: d.title, items: d.items, track: track, cards: [], imgs: [], col: 0, loaded: 0, row: row, cap: cap };
      var marks = d.id !== 'continue' && d.id !== 'new';
      h2.appendChild(cap);
      row.appendChild(h2);
      d.items.forEach(function (it, i) {
        var c = el('div', 'c'), img = null;
        c._col = i;
        if (it.poster) {
          img = el('img'); img.alt = ''; img.decoding = 'async';
          img.onerror = function () { if (img.parentNode) img.parentNode.replaceChild(el('div', 'nm', it.title), img); };
          c.appendChild(img);
        } else c.appendChild(el('div', 'nm', it.title));
        if (it.badge) c.appendChild(el('div', 'ep', it.badge));
        else if (it.kind === 'tv' && it.season) c.appendChild(el('div', 'ep', 'T' + it.season + ':E' + it.episode));
        if (it.progress) {
          var pb = el('div', 'pb'), fill = el('i');
          fill.style.width = (it.progress * 100).toFixed(1) + '%';
          pb.appendChild(fill); c.appendChild(pb);
        }
        if (marks && SEEN[itemKey(it)]) c.appendChild(el('div', 'wk', '✓'));
        track.appendChild(c); rec.cards.push(c); rec.imgs.push(img);
      });
      track._rec = rec;
      row.appendChild(track);
      (box || inner).appendChild(row);
      return rec;
    }

    // Posters load only near the focus, so the TV never decodes hundreds of images at once.
    function loadImages(rec, upTo) {
      upTo = Math.min(upTo, rec.items.length);
      for (var i = rec.loaded; i < upTo; i++) if (rec.imgs[i]) rec.imgs[i].src = rec.items[i].poster;
      if (upTo > rec.loaded) rec.loaded = upTo;
    }
    function loadAround() {
      for (var i = Math.max(0, r - 1); i <= Math.min(rows.length - 1, r + 2); i++) loadImages(rows[i], rows[i].col + 11);
    }

    function render(list, keep, quiet) {
      inner.textContent = '';
      SEEN = watchedSet();
      rows = list.map(function (d) { return buildRow(d); });
      r = 0;
      msg.textContent = !rows.length && mode === 'home' ? 'Carregando…' : '';
      var ri = 0, ci = 0;
      if (keep) rows.forEach(function (row, i) {
        if (row.id !== keep.id) return;
        ri = i; ci = Math.min(keep.col || 0, row.items.length - 1);
        row.items.forEach(function (it, j) { if (keep.item && itemKey(it) === keep.item) ci = j; });
      });
      if (!rows.length) { if (!quiet && mode === 'home') focusTop(topIdx); return; }
      if (quiet) { r = ri; rows[ri].col = ci; place(); return; }
      focusRow(ri, ci);
      if (keep && keep.area === 'top') focusTop(keep.top);
    }

    function currentKey() {
      var row = rows[r];
      return { id: row && row.id, col: row ? row.col : 0, item: row ? itemKey(row.items[row.col]) : null, area: area, top: topIdx };
    }

    // Open a tab: rows already cached show at once, the rest arrive together in one more render.
    function showTab(name, keep, focusTabs) {
      tab = name;
      Array.prototype.forEach.call(topBtns, function (b) { b.classList.toggle('sel', b.getAttribute('data-act') === name); });
      var seq = ++tabSeq;
      app.classList.toggle('explore', name === 'explore');
      if (name === 'explore') { startExplore(keep, focusTabs); return; }
      render(rowsOf(name), keep, false);
      if (focusTabs) focusTop(topIdx);
      // Início first works out its personal rows (in the background), then fetches what is missing.
      var stale = name === 'home' && !persFresh();
      (stale ? computePersonal().catch(function () {}) : Promise.resolve()).then(function () {
        if (seq !== tabSeq) return;
        var miss = missingRows(name);
        if (!miss.length && !stale) return;
        return Promise.all(miss.map(function (d) { return fetchRow(d[0], d[2]).catch(function () { return []; }); })).then(function () {
          saveCache();
          if (seq !== tabSeq || mode !== 'home') return;
          var k = currentKey();
          render(rowsOf(name), k.id ? k : null, P ? true : false);
          if (P) return;
          if (k.area === 'top' || (!k.id && focusTabs)) focusTop(k.top);
          if (!rows.length) msg.textContent = 'Sem conexão com o catálogo. Use "Site completo".';
        });
      });
    }

    function trackOffset(row) {
      var max = Math.max(0, row.items.length * (CW + GAP) - GAP - VIEW_W + 40);
      return Math.max(0, Math.min((row.col - 1) * (CW + GAP), max));
    }
    function place() {
      var row = rows[r];
      row.track.style.transform = 'translate3d(' + (-trackOffset(row)) + 'px,0,0)';
      inner.style.transform = 'translate3d(0,' + (-r * RH) + 'px,0)';
      loadAround();
    }
    function clearFocus() {
      var row = rows[r];
      if (row && row.cards[row.col]) row.cards[row.col].classList.remove('f');
      for (var i = 0; i < topBtns.length; i++) topBtns[i].classList.remove('f');
      q.classList.remove('f');
      for (var j = 0; j < fChips.length; j++) fChips[j].classList.remove('f');
    }
    function focusRow(ri, ci, noScroll) {
      if (!rows.length) return;
      clearFocus();
      area = 'rows';
      r = Math.max(0, Math.min(ri, rows.length - 1));
      var row = rows[r];
      row.col = Math.max(0, Math.min(ci == null ? row.col : ci, row.items.length - 1));
      row.cards[row.col].classList.add('f');
      if (!noScroll) place();
      if (document.activeElement === q) q.blur();
      showHero(row.items[row.col]);
      if (tab === 'explore' && mode === 'home' && r >= rows.length - 2) moreExplore();
    }
    function focusTop(i) {
      clearFocus();
      area = 'top';
      topIdx = Math.max(0, Math.min(i == null ? topIdx : i, topBtns.length - 1));
      topBtns[topIdx].classList.add('f');
    }
    function focusSearchBox() {
      clearFocus();
      area = 'q';
      q.classList.add('f');
      q.focus();
    }

    function metaLine(it) {
      if (it.kind === 'person') return 'Pessoa' + (it.role ? '  ·  ' + it.role : '');
      var bits = [];
      if (it.kind === 'tv' && it.season) bits.push('Parou em T' + it.season + ':E' + it.episode);
      bits.push(it.kind === 'tv' ? 'Série' : 'Filme');
      if (it.year) bits.push(it.year);
      if (it.rating) bits.push('★ ' + it.rating);
      if (it.genres && it.genres.length) bits.push(it.genres.join(', '));
      return bits.join('  ·  ');
    }
    function showHero(it) {
      if (!it) return;
      heroTitle.textContent = it.title || '';
      heroMeta.textContent = metaLine(it);
      heroDesc.textContent = it.overview || '';
      // The backdrop changes only when the focus rests, so moving fast stays smooth.
      clearTimeout(bgTimer);
      bgTimer = setTimeout(function () { setBackdrop(it.backdrop); }, 450);
    }
    function setBackdrop(url) {
      if (url === bgUrl) return;
      bgUrl = url;
      var next = bgImgs[1 - bgOn], cur = bgImgs[bgOn];
      if (!url) { cur.classList.remove('on'); return; }
      next.onload = function () {
        if (bgUrl !== url) return;
        next.classList.add('on'); cur.classList.remove('on'); bgOn = 1 - bgOn;
      };
      next.onerror = function () { if (bgUrl === url) cur.classList.remove('on'); };
      next.src = url;
    }

    // --- opening titles ------------------------------------------------------------------------------
    function busy(text) { load.textContent = text; load.classList.add('on'); }
    function isBusy() { return load.classList.contains('on'); }
    function toast(text) { busy(text); setTimeout(function () { load.classList.remove('on'); }, 2500); }

    function go(url) {
      try {
        sessionStorage.setItem(NAV_KEY, JSON.stringify({ mode: mode, tab: tab, key: currentKey(), home: lastHomeKey,
          panel: savePos(), pages: tab === 'explore' ? EX.page : 0 }));
      } catch (e) {}
      busy('Abrindo…');
      location.href = url;
    }
    function movieUrl(it) { return '/m/' + slug(it.title) + '-' + it.tmdb + '?w=1'; }
    function seriesUrl(it) { return '/s/' + slug(it.title) + '-' + it.tmdb; }
    function episodeUrl(it, s, e) { return seriesUrl(it) + '?w=1&s=' + s + '&e=' + e; }

    function openItem(it) {
      if (!it || isBusy()) return;
      if (it.kind === 'person') { openPerson(it, false); return; }
      // "Continue watching" plays right away; everything else opens the title's page first.
      if (it.resume && it.kind === 'movie') { go(movieUrl(it)); return; }
      if (it.resume && it.season) { go(episodeUrl(it, it.season, it.episode)); return; }
      openPanel(it, false);
    }

    // --- pages: a title (details, seasons and episodes, Franquia, Parecidos, Elenco) or a person -----------------
    // Pages stack in the history: Back goes to the previous page, then to where you were.
    var panel = $('lt-panel'), pTitle = document.querySelector('#lt-pbody h1'), pSub = $('lt-psub'), pBg = $('lt-pbg');
    var pDesc = $('lt-pdesc'), pBtns = $('lt-pbtns'), pSeasons = $('lt-seasons'), epList = $('lt-eplist');
    var pSw = $('lt-sw'), pEps = $('lt-eps'), pRows = $('lt-prows'), pScroll = $('lt-pscroll'), pPhoto = $('lt-pphoto');
    var pageSeq = 0;

    function slim(it) {
      return { kind: it.kind, tmdb: it.tmdb, title: it.title, year: it.year, rating: it.rating, genres: it.genres,
        overview: it.overview, poster: it.poster, backdrop: it.backdrop, role: it.role };
    }
    function newPage(type, it) {
      return { type: type, it: it, key: itemKey(it), kind: it.kind, seasons: [], si: 0, ei: 0, eps: [], chips: [],
        btns: [], bi: 0, rows: [], zones: [], z: 0 };
    }
    function savePos() {
      return P ? { z: P.z, si: P.si, ei: P.ei, bi: P.bi, cols: P.rows.map(function (x) { return x.col; }) } : null;
    }
    // Before opening another page, the current history entry remembers where the focus was.
    function pushPage(st) {
      if (P) history.replaceState(Object.assign({}, history.state || {}, { pos: savePos() }), '');
      st.base = mode; st.q = q.value;
      history.pushState(st, '');
    }
    function clearPage() {
      pSeasons.textContent = ''; epList.textContent = ''; pRows.textContent = '';
      pScroll.style.transform = 'translate3d(0,0,0)';
      pPhoto.style.display = 'none'; pPhoto.removeAttribute('src');
      pBg.removeAttribute('src');
    }
    function showPage() { load.classList.remove('on'); panel.classList.add('on'); }
    function listLabel(on) { return on ? '✓  Na Minha lista' : '+  Minha lista'; }

    function openPanel(it, fromHistory, pos) {
      busy('Carregando…');
      var seq = ++pageSeq;
      tmc('/' + it.kind + '/' + it.tmdb, 'append_to_response=credits,recommendations').then(function (d) {
        if (seq !== pageSeq) return;
        var full = fromTmdb(d, it.kind) || it;
        var seasons = it.kind === 'tv' ? (d.seasons || []).filter(function (s) { return s.season_number > 0 && s.episode_count > 0; })
          .map(function (s) { return { n: s.season_number, count: s.episode_count, eps: null }; }) : [];
        if (!fromHistory) { pushPage({ lite: 'panel', it: slim(full) }); pushRecent(full); }
        P = newPage('title', full);
        P.seasons = seasons;
        var bits = [];
        if (full.year) bits.push(full.year);
        if (d.runtime) bits.push(Math.floor(d.runtime / 60) + 'h ' + (d.runtime % 60) + 'min');
        if (seasons.length) bits.push(seasons.length + (seasons.length > 1 ? ' temporadas' : ' temporada'));
        if (full.rating) bits.push('★ ' + full.rating);
        if (full.genres.length) bits.push(full.genres.join(', '));
        clearPage();
        pTitle.textContent = full.title;
        pSub.textContent = bits.join('  ·  ');
        pDesc.textContent = full.overview || '';
        if (full.backdrop) pBg.src = full.backdrop;

        var label;
        if (it.kind === 'movie') {
          var p = progressOf('movie', it.tmdb);
          label = p && p.time > 60 && p.time / p.duration < 0.95 ? '▶  Continuar de ' + clock(p.time) : '▶  Assistir';
        } else {
          P.prog = lastEpisode(it.tmdb);
          if (P.prog) seasons.forEach(function (x, i) { if (x.n === P.prog.season) P.si = i; });
          var first = seasons[0];
          label = P.prog ? '▶  Continuar T' + P.prog.season + ':E' + P.prog.episode : first ? '▶  Assistir T' + first.n + ':E1' : '▶  Assistir';
        }
        pBtns.textContent = '';
        pBtns.style.display = '';
        P.btns = [el('div', 'chip', label), el('div', 'chip', listLabel(inList(full)))];
        P.btns.forEach(function (b, i) {
          b.addEventListener('click', function () { P.z = 0; P.bi = i; panelOk(); });
          pBtns.appendChild(b);
        });
        P.zones = ['btns'].concat(seasons.length ? ['seasons', 'eps'] : []);
        pSw.style.display = pEps.style.display = seasons.length ? '' : 'none';
        P.chips = seasons.map(function (x, i) {
          var c = el('div', 'chip', 'Temporada ' + x.n);
          c.addEventListener('click', function () {
            P.z = P.zones.indexOf('seasons');
            if (P.si !== i) { P.si = i; P.ei = 0; drawSeason(); }
            paintPanel();
          });
          pSeasons.appendChild(c);
          return c;
        });
        if (pos) {
          P.si = Math.min(pos.si || 0, Math.max(0, seasons.length - 1)); P.ei = pos.ei || 0; P.bi = Math.min(pos.bi || 0, P.btns.length - 1);
          if (pos.z != null && pos.z < P.zones.length) P.z = pos.z;
        }
        showPage();
        if (seasons.length) drawSeason(pos ? P.ei : null);
        paintPanel();
        titleRows(d, it.kind).then(function (list) { if (seq === pageSeq && P) drawPageRows(list, pos); });
      }).catch(function () {
        if (seq !== pageSeq) return;
        load.classList.remove('on');
        if (!fromHistory) go(it.kind === 'movie' ? movieUrl(it).replace('?w=1', '') : seriesUrl(it));
      });
    }

    // Franquia (movies of one saga, in release order), Parecidos and Elenco (direction or creation first).
    function titleRows(d, kind) {
      var recs = ((d.recommendations || {}).results || []).map(function (t) { return fromTmdb(t, kind); })
        .filter(function (x) { return x && x.poster; });
      var cast = [], seen = {};
      function addPerson(c, role) { if (!seen[c.id]) { seen[c.id] = 1; cast.push(personItem(c, role)); } }
      if (kind === 'movie') ((d.credits || {}).crew || []).forEach(function (c) { if (c.job === 'Director') addPerson(c, 'Direção'); });
      else (d.created_by || []).forEach(function (c) { addPerson(c, 'Criação'); });
      ((d.credits || {}).cast || []).slice(0, 15).forEach(function (c) { addPerson(c, c.character || 'Atuação'); });
      var franchise = d.belongs_to_collection ? tmc('/collection/' + d.belongs_to_collection.id).then(function (c) {
        var parts = (c.parts || []).filter(function (x) { return x.poster_path; }).sort(function (a, b) {
          return (a.release_date || '9999') < (b.release_date || '9999') ? -1 : 1;
        }).map(function (t) { return fromTmdb(t, 'movie'); });
        var name = String(c.name || '').replace(/\s*[:\-–]?\s*Cole[cç][aã]o\s*[:\-–]?\s*/i, ' ').trim();
        return parts.length > 1 ? { id: 'p-col', title: 'Franquia · ' + (name || c.name), items: parts } : null;
      }, function () { return null; }) : Promise.resolve(null);
      var similar = recs.length ? Promise.resolve(recs) : tmc('/' + kind + '/' + d.id + '/similar').then(function (j) {
        return (j.results || []).map(function (t) { return fromTmdb(t, kind); }).filter(function (x) { return x && x.poster; });
      }, function () { return []; });
      return Promise.all([franchise, similar]).then(function (x) {
        var out = [];
        if (x[0]) out.push(x[0]);
        if (x[1].length) out.push({ id: 'p-sim', title: 'Parecidos', items: x[1] });
        if (cast.length) out.push({ id: 'p-cast', title: 'Elenco', items: cast });
        return out;
      });
    }

    function openPerson(it, fromHistory, pos) {
      busy('Carregando…');
      var seq = ++pageSeq;
      tmc('/person/' + it.tmdb, 'append_to_response=combined_credits').then(function (d) {
        if (seq !== pageSeq) return;
        var me = { kind: 'person', tmdb: d.id, title: d.name || it.title, role: DEPT[d.known_for_department] || it.role || '',
          poster: d.profile_path ? IMG + 'w342' + d.profile_path : it.poster, overview: '', genres: [], backdrop: '' };
        if (!fromHistory) pushPage({ lite: 'person', p: slim(me) });
        P = newPage('person', me);
        var all = personTitles(d.combined_credits || {});
        clearPage();
        pTitle.textContent = me.title;
        pSub.textContent = [me.role, all.length + ' títulos'].filter(Boolean).join('  ·  ');
        pDesc.textContent = String(d.biography || '').slice(0, 400);
        if (me.poster) { pPhoto.src = me.poster; pPhoto.style.display = 'block'; }
        pBtns.style.display = pSw.style.display = pEps.style.display = 'none';
        showPage();
        var list = [], mv = all.filter(function (x) { return x.kind === 'movie'; }), tv = all.filter(function (x) { return x.kind === 'tv'; });
        if (mv.length) list.push({ id: 'p-mv', title: 'Filmes', items: mv.slice(0, 40) });
        if (tv.length) list.push({ id: 'p-tv', title: 'Séries', items: tv.slice(0, 40) });
        if (!list.length) pDesc.textContent = 'Nenhum título encontrado.';
        drawPageRows(list, pos);
      }).catch(function () {
        if (seq !== pageSeq) return;
        load.classList.remove('on');
        toast('Não deu para abrir agora');
      });
    }

    function drawPageRows(list, pos) {
      pRows.textContent = '';
      SEEN = watchedSet();
      P.rows = list.map(function (d) { return buildRow(d, pRows); });
      P.rows.forEach(function (rec, i) {
        P.zones.push('r' + i);
        if (pos && pos.cols && pos.cols[i] != null) rec.col = Math.max(0, Math.min(pos.cols[i], rec.items.length - 1));
        loadImages(rec, rec.col + 11);
      });
      if (pos && pos.z != null && pos.z < P.zones.length) P.z = pos.z;
      paintPanel();
    }

    // Episodes of a season load when the season is shown (names in Portuguese, watched ones marked).
    function drawSeason(keepEi) {
      var S = P.seasons[P.si], sel = P.si, watched = watchedOf(P.it.tmdb), page = P;
      function draw() {
        if (P !== page || P.si !== sel) return;
        epList.textContent = '';
        P.eps = S.eps.map(function (e, i) {
          var row = el('div', 'epi');
          row._i = i;
          row.appendChild(el('div', 'w', watched[S.n + '-' + e.n] ? '✓' : ''));
          row.appendChild(el('div', 'n', String(e.n)));
          row.appendChild(el('div', 't', e.name));
          if (e.date) row.appendChild(el('div', 'd', e.date.split('-').reverse().join('/')));
          row.addEventListener('click', function () { P.z = P.zones.indexOf('eps'); P.ei = i; panelOk(); });
          epList.appendChild(row);
          return row;
        });
        if (keepEi == null && P.prog && P.prog.season === S.n) {
          S.eps.forEach(function (e, i) { if (e.n === P.prog.episode) P.ei = i; });
        }
        P.ei = Math.max(0, Math.min(P.ei, P.eps.length - 1));
        paintPanel();
      }
      if (S.eps) { draw(); return; }
      P.eps = [];
      epList.textContent = '';
      epList.appendChild(el('div', 'epi', 'Carregando episódios…'));
      tmc('/tv/' + P.it.tmdb + '/season/' + S.n).then(function (j) {
        S.eps = (j.episodes || []).map(function (e) {
          return { n: e.episode_number, name: e.name || 'Episódio ' + e.episode_number, date: e.air_date || '' };
        });
      }, function () {
        S.eps = [];
        for (var i = 1; i <= S.count; i++) S.eps.push({ n: i, name: 'Episódio ' + i, date: '' });
      }).then(draw);
    }

    function zone() { return P.zones[P.z] || ''; }
    function capText(it) {
      if (!it) return '';
      return it.title + (it.kind === 'person' ? (it.role ? ' · ' + it.role : '') : it.year ? ' · ' + it.year : '');
    }
    function paintPanel(noScroll) {
      var z = zone(), cur = z.charAt(0) === 'r' ? P.rows[+z.slice(1)] : null;
      var y = cur && !noScroll ? Math.max(0, cur.row.offsetTop - 300) : 0;
      P.btns.forEach(function (b, i) { b.classList.toggle('f', z === 'btns' && i === P.bi); });
      P.chips.forEach(function (c, i) { c.classList.toggle('sel', i === P.si); c.classList.toggle('f', z === 'seasons' && i === P.si); });
      P.eps.forEach(function (e, i) { e.classList.toggle('f', z === 'eps' && i === P.ei); });
      P.rows.forEach(function (rec, i) {
        var on = z === 'r' + i;
        rec.cards.forEach(function (c, j) { c.classList.toggle('f', on && j === rec.col); });
        rec.cap.textContent = on ? capText(rec.items[rec.col]) : '';
      });
      if (noScroll) return;
      if (P.chips.length) pSeasons.style.transform = 'translate3d(' + (-Math.max(0, P.chips[P.si].offsetLeft - 900)) + 'px,0,0)';
      epList.style.transform = 'translate3d(0,' + (-Math.max(0, P.ei - 2) * EP_H) + 'px,0)';
      if (cur) {
        cur.track.style.transform = 'translate3d(' + (-trackOffset(cur)) + 'px,0,0)';
        loadImages(cur, cur.col + 11);
      }
      pScroll.style.transform = 'translate3d(0,' + (-y) + 'px,0)';
    }

    function panelOk() {
      var z = zone(), it = P.it;
      if (z === 'btns') {
        if (P.bi === 1) { P.btns[1].textContent = listLabel(toggleList(it)); listDirty = true; return; }
        if (P.kind === 'movie') go(movieUrl(it));
        else if (P.prog) go(episodeUrl(it, P.prog.season, P.prog.episode));
        else if (P.seasons.length) go(episodeUrl(it, P.seasons[0].n, 1));
        else go(seriesUrl(it));
      } else if (z === 'seasons') { P.z++; paintPanel(); }
      else if (z === 'eps') {
        if (P.eps.length && P.seasons[P.si].eps) go(episodeUrl(it, P.seasons[P.si].n, P.seasons[P.si].eps[P.ei].n));
      } else if (z.charAt(0) === 'r') {
        var rec = P.rows[+z.slice(1)];
        openItem(rec.items[rec.col]);
      }
    }

    var listDirty = false;
    function closePanel() { panel.classList.remove('on'); clearPage(); P = null; pageSeq++; }

    function panelKey(k) {
      if (k === 13) { panelOk(); return; }
      var z = zone();
      if (k === 33 || k === 34) {
        if (z === 'eps') P.ei = Math.max(0, Math.min(P.eps.length - 1, P.ei + (k === 34 ? 5 : -5)));
        else P.z = Math.max(0, Math.min(P.zones.length - 1, P.z + (k === 34 ? 5 : -5)));
      } else if (k === 38) { if (z === 'eps' && P.ei > 0) P.ei--; else if (P.z > 0) P.z--; }
      else if (k === 40) { if (z === 'eps' && P.ei < P.eps.length - 1) P.ei++; else if (P.z < P.zones.length - 1) P.z++; }
      else {
        var dx = k === 39 ? 1 : -1;
        if (z === 'btns') P.bi = Math.max(0, Math.min(P.btns.length - 1, P.bi + dx));
        else if (z === 'seasons') {
          var si = P.si + dx;
          if (si >= 0 && si < P.seasons.length) { P.si = si; P.ei = 0; drawSeason(0); }
        } else if (z.charAt(0) === 'r') {
          var rec = P.rows[+z.slice(1)];
          rec.col = Math.max(0, Math.min(rec.items.length - 1, rec.col + dx));
        }
      }
      paintPanel();
    }

    // --- explore: every title of the catalog, filtered like the site ------------------------------------------
    var FKEY = 'rafa_lite_filter';
    var F = readJSON(FKEY) || {};
    F.type = F.type || 'movie'; F.genre = F.genre || ''; F.year = F.year || ''; F.prov = F.prov || ''; F.sort = F.sort || 'popularity.desc';
    F.lang = F.lang || ''; F.vote = F.vote || '';
    var filtersEl = $('lt-filters'), fChips = [], fIdx = 0, EX = { items: [], page: 0, total: 1, loading: false, seq: 0 };
    var FILTERS = ['type', 'genre', 'year', 'lang', 'vote', 'prov', 'sort'];
    var LANGS = [['pt', 'Português'], ['en', 'Inglês'], ['es', 'Espanhol'], ['ko', 'Coreano'], ['ja', 'Japonês'], ['fr', 'Francês'],
      ['it', 'Italiano'], ['de', 'Alemão'], ['hi', 'Hindi'], ['zh', 'Chinês'], ['tr', 'Turco'], ['th', 'Tailandês'],
      ['sv', 'Sueco'], ['da', 'Dinamarquês'], ['no', 'Norueguês'], ['ru', 'Russo']];
    function optionsOf(f) {
      if (f === 'type') return [['movie', 'Filmes'], ['tv', 'Séries']];
      if (f === 'genre') return [['', 'Todos']].concat((F.type === 'tv' ? TV_GENRES : MOVIE_GENRES).map(function (g) { return [String(g), GENRES[g]]; }));
      if (f === 'year') {
        // Decades first (value "d1990"), then single years.
        var ys = [['', 'Todos']], now = new Date().getFullYear();
        for (var d = Math.floor(now / 10) * 10; d >= 1930; d -= 10) ys.push(['d' + d, 'Anos ' + (d >= 2000 ? d : String(d).slice(2))]);
        for (var y = now + 1; y >= 1930; y--) ys.push([String(y), String(y)]);
        return ys;
      }
      if (f === 'lang') return [['', 'Todos']].concat(LANGS);
      if (f === 'vote') return [['', 'Qualquer'], ['6', '6+'], ['7', '7+'], ['8', '8+']];
      if (f === 'prov') return [['', 'Todos']].concat(SERVICES.map(function (x) { return [String(x[0]), x[1]]; }));
      return SORTS;
    }
    var F_LABEL = { type: 'Tipo', genre: 'Gênero', year: 'Ano', lang: 'Idioma', vote: 'Nota mínima', prov: 'Serviço', sort: 'Ordem' };
    function labelOf(f) {
      var v = F[f], opts = optionsOf(f);
      for (var i = 0; i < opts.length; i++) if (opts[i][0] === v) return opts[i][1];
      return opts[0][1];
    }
    function drawFilters() {
      filtersEl.textContent = '';
      fChips = FILTERS.map(function (f, i) {
        var c = el('div', 'chip');
        c.appendChild(el('span', null, F_LABEL[f]));
        c.appendChild(document.createTextNode(labelOf(f)));
        c.addEventListener('click', function () { fIdx = i; openPick(f); });
        filtersEl.appendChild(c);
        return c;
      });
    }
    function focusFilters(i) {
      clearFocus();
      area = 'filters';
      fIdx = Math.max(0, Math.min(i == null ? fIdx : i, fChips.length - 1));
      fChips[fIdx].classList.add('f');
    }
    function exploreQuery(page) {
      var tv = F.type === 'tv', today = new Date().toISOString().slice(0, 10);
      var sort = F.sort === 'date.desc' ? (tv ? 'first_air_date.desc' : 'primary_release_date.desc') : F.sort;
      var qs = ['include_adult=false', 'sort_by=' + sort, 'page=' + page], date = tv ? 'first_air_date' : 'primary_release_date';
      var minVotes = F.sort === 'vote_average.desc' ? 200 : F.vote ? 50 : F.sort === 'date.desc' ? 1 : 0;
      if (minVotes) qs.push('vote_count.gte=' + minVotes);
      if (F.sort === 'date.desc') qs.push(date + '.lte=' + today);
      if (F.genre) qs.push('with_genres=' + F.genre);
      if (/^d\d{4}$/.test(F.year)) {
        var d0 = +F.year.slice(1);
        qs.push(date + '.gte=' + d0 + '-01-01', date + '.lte=' + (d0 + 9) + '-12-31');
      } else if (F.year) qs.push((tv ? 'first_air_date_year=' : 'primary_release_year=') + F.year);
      if (F.lang) qs.push('with_original_language=' + F.lang);
      if (F.vote) qs.push('vote_average.gte=' + F.vote);
      if (F.prov) qs.push('watch_region=BR&with_watch_providers=' + F.prov);
      return qs.join('&');
    }
    function exploreRows() {
      var out = [], n = 9;
      for (var i = 0; i < EX.items.length; i += n) {
        out.push({ id: 'x' + i, title: i ? '' : (EX.count ? EX.count.toLocaleString('pt-BR') + ' títulos' : 'Resultados'),
          items: EX.items.slice(i, i + n) });
      }
      return out;
    }
    function loadExplorePage() {
      if (EX.loading || EX.page >= EX.total) return Promise.resolve(false);
      EX.loading = true;
      var seq = EX.seq;
      return tm('/discover/' + F.type, exploreQuery(EX.page + 1)).then(function (j) {
        EX.loading = false;
        if (seq !== EX.seq) return false;
        EX.page = j.page || EX.page + 1;
        EX.total = Math.min(j.total_pages || 1, 500);
        EX.count = j.total_results || 0;
        (j.results || []).forEach(function (t) { var it = fromTmdb(t, F.type); if (it) EX.items.push(it); });
        return true;
      }, function () { EX.loading = false; return false; });
    }
    function startExplore(keep, focusTabs, pages) {
      drawFilters();
      EX = { items: [], page: 0, total: 1, loading: false, seq: EX.seq + 1, count: 0 };
      render([], null, true);
      heroTitle.textContent = heroMeta.textContent = heroDesc.textContent = '';
      msg.textContent = 'Carregando…';
      if (focusTabs !== false && area !== 'rows') { if (area === 'filters') focusFilters(); }
      var want = Math.max(1, pages || (keep && keep.pages) || 1), seq = EX.seq;
      (function next() {
        loadExplorePage().then(function (ok) {
          if (seq !== EX.seq) return;
          if (ok && EX.page < want) { next(); return; }
          var wasArea = area;
          render(exploreRows(), keep && keep.id ? keep : null, wasArea !== 'rows' && !(keep && keep.id));
          msg.textContent = EX.items.length ? '' : 'Nenhum título com esses filtros';
          if (keep && keep.area === 'top') focusTop(keep.top);
          else if (wasArea === 'filters' || (keep && keep.area === 'filters')) focusFilters();
          else if (wasArea === 'top' || focusTabs) focusTop();
          keep = null;
        });
      })();
    }
    function moreExplore() {
      var seq = EX.seq;
      loadExplorePage().then(function (ok) {
        if (!ok || seq !== EX.seq || tab !== 'explore' || mode !== 'home') return;
        var k = currentKey();
        render(exploreRows(), k.area === 'rows' ? k : null, k.area !== 'rows');
        if (k.area === 'top') focusTop(k.top); else if (k.area === 'filters') focusFilters();
      });
    }

    // Option picker for a filter.
    var pick = $('lt-pick'), pickList = $('lt-plist'), PK = null;
    function openPick(f) {
      var opts = optionsOf(f), cur = 0;
      opts.forEach(function (o, i) { if (o[0] === F[f]) cur = i; });
      PK = { f: f, opts: opts, i: cur, rows: [] };
      pick.querySelector('h2').textContent = F_LABEL[f];
      pickList.textContent = '';
      PK.rows = opts.map(function (o, i) {
        var row = el('div', 'epi' + (i === cur ? ' sel' : ''));
        row._i = i;
        row.appendChild(el('div', 't', o[1]));
        row.addEventListener('click', function () { PK.i = i; choosePick(); });
        pickList.appendChild(row);
        return row;
      });
      pick.classList.add('on');
      history.pushState({ lite: 'pick' }, '');
      paintPick();
    }
    function paintPick() {
      PK.rows.forEach(function (row, i) { row.classList.toggle('f', i === PK.i); });
      pickList.style.transform = 'translate3d(0,' + (-Math.max(0, PK.i - 4) * EP_H) + 'px,0)';
    }
    function closePick() { pick.classList.remove('on'); PK = null; }
    function choosePick() {
      var f = PK.f, v = PK.opts[PK.i][0];
      history.back(); // closes the picker through popstate
      if (F[f] === v) return;
      F[f] = v;
      if (f === 'type') F.genre = '';
      try { localStorage.setItem(FKEY, JSON.stringify(F)); } catch (e) {}
      area = 'filters';
      startExplore(null, false);
    }
    function pickKey(k) {
      if (k === 13) { choosePick(); return; }
      if (k === 38 && PK.i > 0) PK.i--;
      else if (k === 40 && PK.i < PK.opts.length - 1) PK.i++;
      else if (k === 37 || k === 33) PK.i = Math.max(0, PK.i - 10);
      else if (k === 39 || k === 34) PK.i = Math.min(PK.opts.length - 1, PK.i + 10);
      paintPick();
    }

    // --- search ------------------------------------------------------------------------------------------
    var searchTimer = null, searchSeq = 0, lastHomeKey = null, lastQuery = null;
    function enterSearch() {
      lastHomeKey = currentKey();
      mode = 'search';
      app.classList.add('search');
      history.pushState({ lite: 'search', q: '' }, '');
      q.value = '';
      showRecent();
      heroTitle.textContent = heroMeta.textContent = heroDesc.textContent = '';
      msg.textContent = 'Digite o nome de um filme, série ou pessoa';
      focusSearchBox();
    }
    // Before typing, the search shows the titles you opened lately.
    function showRecent() {
      var rec = recentItems();
      render(rec.length ? [{ id: 's-recent', title: 'Abertos recentemente', items: rec }] : [], null, true);
    }
    function exitSearch() {
      mode = 'home';
      app.classList.remove('search');
      clearTimeout(searchTimer); searchSeq++;
      q.blur(); q.value = '';
      showTab(tab, lastHomeKey);
    }
    function runSearch(keep) {
      var text = q.value.trim(), seq = ++searchSeq;
      lastQuery = text;
      if (history.state && history.state.lite === 'search') history.replaceState({ lite: 'search', q: text }, '');
      if (text.length < 2) {
        showRecent();
        heroTitle.textContent = heroMeta.textContent = '';
        msg.textContent = 'Digite o nome de um filme, série ou pessoa';
        return;
      }
      msg.textContent = 'Buscando…';
      tm('/search/multi', 'include_adult=false&query=' + encodeURIComponent(text)).then(function (j) {
        if (seq !== searchSeq || mode !== 'search') return;
        // Filmes, Séries and Pessoas; the row with the most popular match goes on top.
        var groups = { movie: [], tv: [], person: [] }, best = { movie: -1, tv: -1, person: -1 };
        (j.results || []).forEach(function (t) {
          var it = t.media_type === 'person' ? personItem(t) : fromTmdb(t);
          if (!it || !it.poster) return;
          groups[it.kind].push(it);
          best[it.kind] = Math.max(best[it.kind], t.popularity || 0);
        });
        var list = [['movie', 's-movie', 'Filmes'], ['tv', 's-series', 'Séries'], ['person', 's-people', 'Pessoas']]
          .filter(function (g) { return groups[g[0]].length; })
          .sort(function (a, b) { return best[b[0]] - best[a[0]]; })
          .map(function (g) { return { id: g[1], title: g[2], items: groups[g[0]] }; });
        render(list, keep, area === 'q');
        msg.textContent = list.length ? '' : 'Nada encontrado para "' + text + '"';
        if (area === 'q') heroTitle.textContent = heroMeta.textContent = '';
      }, function () { if (seq === searchSeq) msg.textContent = 'Sem conexão. Tente de novo.'; });
    }
    q.addEventListener('input', function () { clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 600); });

    // --- keys, pointer and history -------------------------------------------------------------------------
    function topAction(i) {
      var act = topBtns[i].getAttribute('data-act');
      topIdx = i;
      if (act === 'search') { if (mode === 'search') focusSearchBox(); else enterSearch(); }
      else if (act === 'full') go('/?full=1');
      else {
        if (mode === 'search') { tab = act; lastHomeKey = { area: 'top', top: i }; history.back(); return; } // exitSearch shows it
        showTab(act, null, false);
      }
    }
    Array.prototype.forEach.call(topBtns, function (b, i) {
      b.addEventListener('click', function () { if (!isBusy()) topAction(i); });
    });

    window.addEventListener('keydown', function (e) {
      var k = e.keyCode;
      // 33/34: the remote's channel buttons (CH ▲ ▼) jump 5 rows.
      if (k !== 37 && k !== 38 && k !== 39 && k !== 40 && k !== 13 && k !== 33 && k !== 34) return;
      if (isBusy()) { e.preventDefault(); return; }
      if (PK) { e.preventDefault(); pickKey(k); return; }
      if (P) { e.preventDefault(); panelKey(k); return; }
      if (k === 33 || k === 34) {
        e.preventDefault();
        if (area === 'rows' && rows[r]) {
          if (k === 33 && r === 0) k = 38;
          else { focusRow(r + (k === 34 ? 5 : -5)); return; }
        } else if (k === 34 && area !== 'q') k = 40;
        else return;
      }
      if (area === 'filters') {
        e.preventDefault();
        if (k === 37) focusFilters(fIdx - 1);
        else if (k === 39) focusFilters(fIdx + 1);
        else if (k === 38) focusTop();
        else if (k === 40) { if (rows.length) focusRow(0, rows[0].col); }
        else if (k === 13) openPick(FILTERS[fIdx]);
        return;
      }
      if (area === 'q') {
        if (document.activeElement !== q) {
          // On-screen keyboard closed: OK opens it again, Down goes to the results, Up to the tabs.
          e.preventDefault();
          if (k === 13) q.focus();
          else if (k === 40 && rows.length) focusRow(0, rows[0].col);
          else if (k === 38) focusTop(0);
          return;
        }
        if (k === 40 || k === 13) {
          e.preventDefault();
          clearTimeout(searchTimer);
          if (k === 13 && q.value.trim() !== lastQuery) runSearch();
          if (rows.length) focusRow(0, rows[0].col); else q.blur();
        }
        return;
      }
      e.preventDefault();
      if (area === 'top') {
        if (k === 37) focusTop(topIdx - 1);
        else if (k === 39) focusTop(topIdx + 1);
        else if (k === 40) { if (mode === 'search') focusSearchBox(); else if (tab === 'explore') focusFilters(); else if (rows.length) focusRow(r); }
        else if (k === 13) topAction(topIdx);
        return;
      }
      var row = rows[r];
      if (!row) { if (mode === 'search') focusSearchBox(); else if (tab === 'explore') focusFilters(); else focusTop(); return; }
      if (k === 37) focusRow(r, row.col - 1);
      else if (k === 39) focusRow(r, row.col + 1);
      else if (k === 40) focusRow(r + 1);
      else if (k === 38) {
        if (r > 0) focusRow(r - 1);
        else if (mode === 'search') focusSearchBox();
        else if (tab === 'explore') focusFilters();
        else focusTop();
      } else if (k === 13) openItem(row.items[row.col]);
    }, true);

    // Magic Remote pointer: hovering highlights without scrolling (scrolling under a still pointer
    // would keep changing the hovered card), the wheel moves between rows and a click opens.
    document.addEventListener('mousemove', function (e) {
      if ((!e.movementX && !e.movementY) || isBusy() || PK) return;
      var t = e.target;
      if (P) {
        var ep = t.closest && t.closest('.epi');
        if (ep && ep._i != null && !(zone() === 'eps' && P.ei === ep._i)) { P.z = P.zones.indexOf('eps'); P.ei = ep._i; paintPanel(true); return; }
        var pc = t.closest && t.closest('#lt-prows .c');
        var pi = pc ? P.rows.indexOf(pc.parentNode._rec) : -1;
        if (pi >= 0 && !(zone() === 'r' + pi && P.rows[pi].col === pc._col)) { P.z = P.zones.indexOf('r' + pi); P.rows[pi].col = pc._col; paintPanel(true); }
        return;
      }
      var c = t.closest && t.closest('.c');
      if (c && !c.classList.contains('f')) {
        var ri = rows.indexOf(c.parentNode._rec);
        if (ri >= 0) focusRow(ri, c._col, true);
        return;
      }
      var b = t.closest && t.closest('.bt');
      if (b && !b.classList.contains('f')) focusTop(Array.prototype.indexOf.call(topBtns, b));
    }, { passive: true });
    inner.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.c');
      if (!c || isBusy() || P) return;
      var ri = rows.indexOf(c.parentNode._rec);
      if (ri < 0) return;
      focusRow(ri, c._col, true);
      openItem(rows[ri].items[c._col]);
    });
    pRows.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.c');
      var pi = c ? P.rows.indexOf(c.parentNode._rec) : -1;
      if (pi < 0 || isBusy()) return;
      P.z = P.zones.indexOf('r' + pi); P.rows[pi].col = c._col;
      openItem(P.rows[pi].items[c._col]);
    });
    var wheelAt = 0;
    window.addEventListener('wheel', function (e) {
      if (isBusy() || PK || Date.now() - wheelAt < 250) return;
      if (P) { wheelAt = Date.now(); panelKey(e.deltaY > 0 ? 40 : 38); return; }
      if (!rows.length) return;
      wheelAt = Date.now();
      focusRow((area === 'rows' ? r : 0) + (e.deltaY > 0 ? 1 : -1));
    }, { passive: true });

    // Back (history.back() on webOS) walks the history: picker, then pages one by one, then the search.
    // Under the app sits a "root" entry: reaching it means Back on the screen itself, see backToTop().
    window.addEventListener('popstate', function (e) {
      var st = e.state || {};
      if (PK && st.lite !== 'pick') { closePick(); return; }
      if (st.lite === 'panel' || st.lite === 'person') {
        var key = itemKey(st.lite === 'panel' ? st.it : st.p);
        if (!P || P.key !== key) { if (st.lite === 'panel') openPanel(st.it, true, st.pos); else openPerson(st.p, true, st.pos); }
        return;
      }
      if (P) {
        closePanel();
        if (listDirty && mode === 'home' && tab === 'home') render(rowsOf('home'), currentKey());
        else if (rows.length) focusRow(r);
        listDirty = false;
      }
      if (mode === 'search' && st.lite !== 'search') exitSearch();
      if (st.lite === 'root') backToTop();
    });
    function tabIndex(name) {
      for (var i = 0; i < topBtns.length; i++) if (topBtns[i].getAttribute('data-act') === name) return i;
      return 1;
    }
    function armBack() { history.pushState({ lite: 'home' }, ''); }
    // Back on a row goes up to the tabs; on the tabs of another tab, to Início; on Início's tabs, out of the app.
    function backToTop() {
      if (area !== 'top') {
        if (rows[r] && rows[r].cards[rows[r].col]) rows[r].cards[rows[r].col].classList.remove('f');
        r = 0;
        if (rows.length) place();
        focusTop(tabIndex(tab));
        armBack();
      } else if (tab !== 'home') {
        armBack();
        topIdx = tabIndex('home');
        showTab('home', null, true);
      } else {
        try { if (window.PalmSystem && window.PalmSystem.platformBack) { window.PalmSystem.platformBack(); return; } } catch (err) {}
        window.close();
      }
    }
    // Coming back to the app after leaving it with Back: arm the guard again.
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && history.state && history.state.lite === 'root') armBack();
    });

    // Coming back from the player: the page may be restored from the back/forward cache.
    window.addEventListener('pageshow', function (e) {
      load.classList.remove('on');
      if (e.persisted && mode === 'home' && !P && tab !== 'explore') render(rowsOf(tab), currentKey());
    });

    // --- start -------------------------------------------------------------------------------------------
    var st = history.state || {}, saved = readJSON(NAV_KEY, sessionStorage) || {};
    if (!st.lite) { history.replaceState({ lite: 'root' }, ''); armBack(); }
    else if (st.lite === 'root') armBack();
    try { sessionStorage.removeItem(NAV_KEY); } catch (e) {}
    lastHomeKey = saved.home || null;
    if (saved.tab && TABS[saved.tab]) tab = saved.tab;
    if (saved.key && saved.key.top != null) topIdx = saved.key.top;
    if (st.lite === 'search' || ((st.lite === 'panel' || st.lite === 'person') && st.base === 'search')) {
      mode = 'search';
      app.classList.add('search');
      Array.prototype.forEach.call(topBtns, function (b) { b.classList.toggle('sel', b.getAttribute('data-act') === tab); });
      q.value = st.q || '';
      runSearch(saved.mode === 'search' ? saved.key : null);
    } else {
      var keep = saved.mode === 'home' ? saved.key : null;
      if (keep && saved.pages) keep.pages = saved.pages;
      showTab(tab, keep);
    }
    if (st.lite === 'panel' && st.it) openPanel(st.it, true, saved.panel || st.pos);
    if (st.lite === 'person' && st.p) openPerson(st.p, true, saved.panel || st.pos);
  }
})();

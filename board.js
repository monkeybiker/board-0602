/* \u4f48\u544a\u6b04 2026-12-24-v22 \u2014 \u7531 tools/build.py \u7522\u751f\uff0c\u8acb\u52ff\u76f4\u63a5\u4fee\u6539 */
var BOARD_VERSION = "2026-12-24-v22";
(function () {
  var st = document.createElement("style"); st.type = "text/css";
  st.appendChild(document.createTextNode("\n  html, body { margin: 0; padding: 0; height: 100%; overflow: hidden; }\n  body {\n    background: #0e0d0b; color: #f2ece1;\n    font-family: \"Microsoft JhengHei\", \"\u5fae\u8edf\u6b63\u9ed1\u9ad4\", \"Segoe UI\", sans-serif;\n    -ms-user-select: none; user-select: none;\n  }\n  .serif { font-family: Cambria, Georgia, \"Times New Roman\", serif; }\n  .caps { text-transform: uppercase; letter-spacing: 0.25em; font-size: 1.5vh; color: #8a8275; }\n\n  /* ---- header / footer ---- */\n  #header { position: absolute; left: 2vw; right: 2vw; top: 2.6vh; height: 8vh; }\n  #header .caps { margin-bottom: 0.6vh; }\n  /* \u81e8\u6642\u72c0\u614b\uff1a\u756b\u9762\u4e2d\u592e\u6d6e\u5c64 */\n  #ov { display: none; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.62); z-index: 5; }\n  #ovc {\n    position: absolute; left: 50%; top: 50%; width: 60vw; height: 44vh; margin: -22vh 0 0 -30vw; box-sizing: border-box;\n    background: #191713; border: 0.35vh solid #d4af37; border-radius: 2.4vh; text-align: center; padding: 5.5vh 2vw 0;\n    box-shadow: 0 1.5vh 4vh rgba(0, 0, 0, 0.5); overflow: hidden;\n  }\n  #ovc .k { font-size: 1.8vh; letter-spacing: 0.35em; color: #c9a24b; }\n  #ovText { font-size: 12vh; color: #e8c872; font-weight: bold; line-height: 1.15; margin-top: 2vh; word-wrap: break-word; }\n  #ovSub { font-size: 3.4vh; color: #f2ece1; margin-top: 2.4vh; }\n  #presence { display: none; font-size: 4.4vh; line-height: 1.15; color: #e8c872; margin-right: 24vw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  #presence .pd { display: inline-block; width: 1.6vh; height: 1.6vh; border-radius: 50%; background: #e8c872; margin-right: 0.9vw; vertical-align: middle; }\n  #presence .sub { font-size: 2.2vh; color: #c9c0b0; margin-left: 1.2vw; border: 1px solid #5e574c; border-radius: 1.6vh; padding: 0.3vh 0.8vw; vertical-align: middle; }\n  #footer {\n    position: absolute; left: 2vw; right: 2vw; bottom: 0; height: 5vh; line-height: 5vh;\n    border-top: 1px solid #2d2922;\n  }\n  #status { float: left; }\n  #status.err { color: #e07a6f; }\n  #footer .right { float: right; }\n\n  /* ---- cards ---- */\n  .card {\n    position: absolute; box-sizing: border-box; overflow: hidden;\n    background: #191713; border-radius: 1.6vh;\n    box-shadow: 0 0.3vh 1.2vh rgba(0, 0, 0, 0.35); border: 1px solid #2b2720;\n    padding: 2.6vh 1.6vw;\n  }\n  .card h3 { margin: 0 0 1.8vh; font-size: 2.5vh; font-weight: normal; color: #f2ece1; }\n  .card h3 .count { float: right; font-size: 2vh; color: #8a8275; padding-top: 0.4vh; }\n\n  #cClock   { left: 2vw;   top: 6vh;    width: 28.5vw; height: 33vh; }\n  #cWeather { left: 2vw;   top: 41vh;   width: 28.5vw; bottom: 7vh; }\n  #cToday   { left: 32vw;  top: 6vh;    width: 33vw;   bottom: 33vh; }\n  #cLeave   { left: 32vw;  top: 69vh;   width: 33vw;   bottom: 7vh; }\n  #cNext    { left: 66.5vw; top: 6vh;    right: 2vw;   bottom: 7vh; }\n\n  /* \u6bd4\u8f03\u65b9\u7684\u87a2\u5e55\uff08Surface Pro 3:2\u3001\u5e73\u677f 4:3\uff09\uff1a\u5de6\u6b04\u52a0\u5bec\uff0c\u907f\u514d\u65e5\u671f\u63db\u884c\u3001\u52a0\u73ed\u90a3\u884c\u88ab\u64e0\u6389 */\n  @media (max-aspect-ratio: 16/10) {\n    #cClock   { width: 33vw; }\n    #cWeather { width: 33vw; }\n    #cToday   { left: 36.5vw; width: 30vw; }\n    #cLeave   { left: 36.5vw; width: 30vw; }\n    #cNext    { left: 68vw; }\n  }\n\n  /* clock */\n  #time { font-size: 14vh; line-height: 1; color: #f2ece1; margin-top: 0.4vh; }\n  #sec { font-size: 4.5vh; color: #5e574c; margin-left: 0.4vw; }\n  #date { font-size: 3vh; color: #c9c0b0; margin-top: 1.4vh; }\n  #punch { margin-top: 2vh; font-size: 2.8vh; color: #e8c872; letter-spacing: 0.05em; }\n  #punch .lb { display: inline-block; border: 1px solid #5e574c; border-radius: 1.4vh; padding: 0.2vh 0.7vw; margin-right: 0.6vw; font-size: 1.8vh; color: #c9c0b0; }\n  #punch.none { color: #5e574c; }\n  #punch .off { margin-left: 1.6vw; }\n  #ot { margin-top: 1.4vh; font-size: 2.8vh; color: #e8c872; letter-spacing: 0.05em; display: none; }\n  #ot .lb { display: inline-block; border: 1px solid #b08a2e; border-radius: 1.4vh; padding: 0.2vh 0.7vw; margin-right: 0.6vw; font-size: 1.8vh; color: #e8c872; }\n  #ot .h { font-size: 2vh; color: #8a8275; margin-left: 0.6vw; }\n  /* \u6709\u52a0\u73ed\u6642\u6642\u9418\u7e2e\u5c0f\u4e00\u9ede\uff0c\u9a30\u51fa\u4e00\u884c */\n  #cClock.has-ot #time { font-size: 10.5vh; }\n  #cClock.has-ot #sec { font-size: 3.6vh; }\n  #cClock.has-ot #date { margin-top: 0.8vh; }\n  #cClock.has-ot #punch { margin-top: 1.2vh; }\n\n  /* weather */\n  #wTop { overflow: hidden; }\n  #wIcon { float: left; width: 11vh; height: 11vh; margin-right: 1.2vw; }\n  #wIcon svg, .fc svg { width: 100%; height: 100%; }\n  #wTemp { font-size: 9.5vh; line-height: 1; padding-top: 0.8vh; }\n  /* \u7a7a\u6c23\u54c1\u8cea\uff1a\u5929\u6c23\u5361\u7247\u53f3\u4e0a\uff0c\u7528\u6578\u5b57\u984f\u8272\u8868\u793a\u7b49\u7d1a */\n  #wAir { display: none; float: right; text-align: right; white-space: nowrap; margin-top: 0.2vh; }\n  #wAir .k { font-size: 1.7vh; color: #8a8275; letter-spacing: 0.15em; }\n  #wAir .v { font-size: 6.4vh; line-height: 1.05; margin-top: 0.6vh; }\n  #wAir .s { font-size: 1.7vh; color: #8a8275; margin-top: 0.8vh; }\n  #wDesc { font-size: 2.3vh; color: #8a8275; margin-top: 0.6vh; }\n  #wMore { margin-top: 1.6vh; font-size: 2.1vh; color: #c9c0b0; }\n  #wMore span { display: inline-block; background: #24211b; border-radius: 2vh; padding: 0.5vh 0.9vw; margin-right: 0.4vw; }\n  #wDaily { width: 100%; border-collapse: collapse; margin-top: 2.4vh; }\n  #wDaily td { width: 33%; text-align: center; padding: 1.4vh 0 0; font-size: 2vh; color: #8a8275; border-top: 1px solid #2d2922; }\n  .fc { width: 5.5vh; height: 5.5vh; margin: 0.6vh auto; }\n  .hi { color: #f2ece1; }\n  .rain { font-size: 1.8vh; color: #d4af37; }\n\n  /* event lists */\n  .row { position: relative; padding: 1.3vh 0.8vw 1.3vh 3.6vw; border-radius: 1.2vh; margin-bottom: 0.5vh; }\n  .row .dot {\n    position: absolute; left: 0.9vw; top: 1.7vh; width: 2.4vh; height: 2.4vh; box-sizing: border-box;\n    border: 0.25vh solid #5e574c; border-radius: 50%; text-align: center; line-height: 2vh;\n    font-size: 1.6vh; color: #0e0d0b;\n  }\n  .row .tm { font-size: 1.9vh; color: #8a8275; }\n  .row .ti { font-size: 2.7vh; color: #f2ece1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .row .lo { font-size: 1.8vh; color: #5e574c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .row.past .dot { background: #d4af37; border-color: #d4af37; }\n  .row.past .ti { color: #8a8275; }\n  .row.now { background: #3a2f14; }\n  .row.now .dot { border-color: #fff; background: #fff; }\n  .row.now .ti { color: #fff; }\n  .row.now .tm, .row.now .lo { color: #e8c872; }\n  .tag { display: inline-block; margin-left: 0.6vw; background: #e8c872; color: #0e0d0b; border-radius: 1vh; padding: 0 0.6vw; font-size: 1.6vh; }\n\n  .day { font-size: 1.9vh; color: #8a8275; letter-spacing: 0.1em; margin: 1.8vh 0 0.8vh; padding-bottom: 0.6vh; border-bottom: 1px solid #2d2922; }\n  .day.first { margin-top: 0; }\n  .nx { overflow: hidden; padding: 0.9vh 0; }\n  .nx .pl {\n    float: left; width: 9vw; box-sizing: border-box; text-align: center;\n    background: #24211b; color: #c9c0b0; border-radius: 1vh; padding: 0.4vh 0; font-size: 1.9vh;\n  }\n  .nx .bd { margin-left: 10vw; }\n  .nx .ti { font-size: 2.4vh; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .nx .lo { font-size: 1.7vh; color: #5e574c; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  /* \u5dee\u5047\uff08\u7368\u7acb\u884c\u4e8b\u66c6\uff0c\u8ddf\u6703\u8b70\u5206\u958b\uff09 */\n  #cLeave h3 .ic { display: inline-block; width: 1.1vh; height: 1.1vh; border-radius: 50%; background: #9cc3b4; margin-right: 0.7vw; vertical-align: middle; }\n  #cLeave.on { border-color: #4f6b61; }\n  .lv { padding: 0.7vh 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 2.2vh; color: #c9c0b0; }\n  .lv .d { display: inline-block; width: 7.5vw; color: #8a8275; font-size: 2vh; }\n  .lv .k { display: inline-block; font-size: 1.8vh; border-radius: 1vh; padding: 0.1vh 0.7vw; margin-right: 0.8vw; border: 1px solid; }\n  .lv .k1 { color: #9cc3b4; border-color: #4f6b61; }\n  .lv .k2 { color: #a9b8e0; border-color: #4d5878; }\n  .lv .k3 { color: #d9a98a; border-color: #7a5a44; }\n  .lv.today { color: #f2ece1; }\n  .lv.today .d { color: #9cc3b4; }\n  /* \u53f3\u5074\u5361\u7247\uff1a\u6709\u5167\u5bb9\u624d\u51fa\u73fe\uff08h-* = \u96b1\u85cf\u90a3\u5f35\uff1bone / two = \u5269\u5e7e\u5f35\uff1bbig = \u53ea\u5269\u4e00\u5f35\u4e14\u7b46\u6578\u5c11\uff0c\u5b57\u653e\u5927\uff09 */\n  body.h-today #cToday, body.h-leave #cLeave, body.h-next #cNext { display: none !important; }\n  body.two #cToday { bottom: 7vh; }\n  body.two #cLeave { top: 6vh; }\n  body.two.h-next #cLeave { left: 66.5vw; right: 2vw; width: auto; }\n  body.one #cToday, body.one #cLeave, body.one #cNext { left: 32vw; right: 2vw; width: auto; top: 6vh; bottom: 7vh; }\n  @media (max-aspect-ratio: 16/10) {\n    body.two.h-next #cLeave { left: 68vw; }\n    body.one #cToday, body.one #cLeave, body.one #cNext { left: 36.5vw; }\n  }\n  body.big .row { padding: 1.8vh 1vw 1.8vh 4.6vw; }\n  body.big .row .dot { left: 1.2vw; top: 2.4vh; width: 3.2vh; height: 3.2vh; line-height: 2.8vh; font-size: 2.2vh; }\n  body.big .row .tm { font-size: 2.6vh; }\n  body.big .row .ti { font-size: 3.8vh; }\n  body.big .row .lo { font-size: 2.4vh; }\n  body.big .tag { font-size: 2.1vh; }\n  body.big .day { font-size: 2.6vh; }\n  body.big .nx { padding: 1.2vh 0; }\n  body.big .nx .pl { font-size: 2.8vh; padding: 0.7vh 0; }\n  body.big .nx .bd { margin-left: 10.5vw; }\n  body.big .nx .ti { font-size: 3.6vh; }\n  body.big .nx .lo { font-size: 2.4vh; }\n  body.big .lv { font-size: 3.2vh; padding: 1.2vh 0; }\n  body.big .lv .d { width: 11.5vw; font-size: 2.9vh; }\n  body.big .lv .k { font-size: 2.6vh; }\n\n  /* \u7a7a\u6a94\u7248\u9762\uff1a14 \u5929\u5167\u6c92\u6709\u884c\u7a0b\u4e5f\u6c92\u6709\u5dee\u5047\u6642\uff0c\u53f3\u908a\u63db\u6210 5 \u9031\u6708\u66c6\uff08\u5929\u6c23\u5beb\u5728\u683c\u5b50\u88e1\uff09 */\n  #cal { display: none; left: 32vw; right: 2vw; top: 6vh; bottom: 7vh; padding: 2vh 1.6vw; }\n  body.idle #cal { display: block; }\n  body.idle #cToday, body.idle #cLeave, body.idle #cNext, body.idle #wDaily { display: none !important; }\n  body.idle #wTop { margin-top: 8vh; }\n  body.idle #wMore { margin-top: 6vh; text-align: center; }\n  #calHd { height: 6vh; line-height: 6vh; white-space: nowrap; overflow: hidden; }\n  #calHd .m { float: left; font-size: 4.4vh; color: #e8c872; }\n  #calHd .y { font-size: 2.2vh; color: #8a8275; margin-left: 0.8vw; }\n  #calHd .n { float: right; max-width: 44vw; font-size: 2.2vh; color: #c9c0b0; overflow: hidden; text-overflow: ellipsis; }\n  #calHd .n b { font-weight: normal; color: #8a8275; margin-right: 0.8vw; }\n  #calTb { width: 100%; border-collapse: collapse; table-layout: fixed; }\n  #calTb th { font-weight: normal; font-size: 2vh; color: #8a8275; height: 4vh; padding: 0 0 0 0.9vw; text-align: left; border-bottom: 1px solid #2d2922; }\n  #calTb td { padding: 0; vertical-align: top; border-top: 1px solid #221f19; }\n  #calTb .c { position: relative; box-sizing: border-box; height: 13.4vh; margin: 0.4vh 0.2vw; padding: 0.6vh 0.7vw 0; border-radius: 1.2vh; overflow: hidden; }\n  #calTb .d { font-size: 3.6vh; line-height: 4.4vh; color: #f2ece1; }\n  #calTb .t { font-size: 1.9vh; line-height: 2.5vh; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  #calTb .ho { color: #e0917f; }\n  #calTb .ev { color: #e8c872; }\n  #calTb .k1 { color: #9cc3b4; }\n  #calTb .k2 { color: #a9b8e0; }\n  #calTb .k3 { color: #d9a98a; }\n  #calTb .ic { position: absolute; right: 0.5vw; top: 0.6vh; width: 4.8vh; height: 4.8vh; }\n  #calTb .ic svg { width: 100%; height: 100%; }\n  #calTb .w { position: absolute; left: 0.7vw; bottom: 0.5vh; font-size: 2vh; line-height: 2.5vh; color: #c9c0b0; white-space: nowrap; }\n  #calTb .w i { font-style: normal; color: #8a8275; margin-left: 0.3vw; }\n  #calTb .w b { font-weight: normal; color: #d4af37; margin-left: 0.5vw; }\n  #calTb .we .d { color: #8a8275; }\n  #calTb .off .d { color: #e0917f; }\n  #calTb .past .d, #calTb .past .t { color: #5e574c; }\n  #calTb .now .c { background: #e8c872; }\n  #calTb .now .d { font-weight: bold; }\n  #calTb .now .d, #calTb .now .t, #calTb .now .w, #calTb .now .w i, #calTb .now .w b { color: #0e0d0b; }\n  #calTb .now svg circle { fill: #0e0d0b; }\n  #calTb .now svg line { stroke: #0e0d0b; }\n  #calTb .now svg g circle, #calTb .now svg g rect { fill: #7d6a35; }\n  @media (max-aspect-ratio: 16/10) {\n    #cal { left: 36.5vw; }\n    #calHd .n { max-width: 40vw; }\n    #calTb .t { font-size: 1.7vh; }\n    #calTb .w { font-size: 1.65vh; }\n    #calTb .ic { width: 4.2vh; height: 4.2vh; }\n  }\n  .empty { font-size: 2.4vh; color: #5e574c; padding: 1.5vh 0.8vw; }\n\n  /* \u7db2\u8def\u4e2d\u65b7\u63d0\u793a */\n  #net { display: none; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.7); z-index: 8; }\n  #netc {\n    position: absolute; left: 50%; top: 50%; width: 56vw; height: 36vh; margin: -18vh 0 0 -28vw; box-sizing: border-box;\n    background: #191713; border: 0.35vh solid #b5654f; border-radius: 2.4vh; text-align: center; padding-top: 5.5vh;\n  }\n  #netc .k { font-size: 1.8vh; letter-spacing: 0.35em; color: #c98a78; }\n  #netc .t { font-size: 7vh; color: #f2ece1; font-weight: bold; margin-top: 1.8vh; }\n  #netc .s { font-size: 3vh; color: #e8c872; margin-top: 2vh; }\n  #netc .r { font-size: 2vh; color: #8a8275; margin-top: 1.6vh; }\n  /* \u4f11\u5047\u4e2d\uff1a\u6574\u5929\u986f\u793a\u5728\u756b\u9762\u4e2d\u592e\uff1b\u7528\u524d\u4e00\u5929\u5df2\u6293\u5230\u7684\u8cc7\u6599\u5224\u65b7\uff0c\u65b7\u7db2\u4e5f\u7167\u5e38\u986f\u793a */\n  #away { display: none; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.78); z-index: 6; }\n  #awc {\n    position: absolute; left: 50%; top: 50%; width: 60vw; height: 44vh; margin: -22vh 0 0 -30vw; box-sizing: border-box;\n    background: #171a18; border: 0.35vh solid #9cc3b4; border-radius: 2.4vh; text-align: center; padding: 6vh 2vw 0;\n    box-shadow: 0 1.5vh 4vh rgba(0, 0, 0, 0.5); overflow: hidden;\n  }\n  #awc .k { font-size: 1.8vh; letter-spacing: 0.35em; color: #9cc3b4; }\n  #awText { font-size: 13vh; color: #d6e8e0; font-weight: bold; line-height: 1.15; margin-top: 2vh; letter-spacing: 0.1em; }\n  #awSub { font-size: 3.4vh; color: #f2ece1; margin-top: 2.4vh; }\n  #awReason { display: none; font-size: 4.2vh; color: #f2ece1; margin-top: 1.4vh; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  /* \u51fa\u5dee\u3001\u516c\u51fa\uff1a\u591a\u4e00\u884c\u4e8b\u7531\uff0c\u5b57\u7d1a\u7a0d\u5fae\u7e2e\u5c0f */\n  #awc.has-reason { padding-top: 4.5vh; }\n  #awc.has-reason #awText { font-size: 11vh; margin-top: 1.4vh; }\n  #awc.has-reason #awReason { display: block; }\n  #awc.has-reason #awSub { font-size: 2.8vh; color: #9cc3b4; margin-top: 1.6vh; }\n  #sleep { display: none; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: #000; z-index: 10; }\n"));
  document.getElementsByTagName("head")[0].appendChild(st);
  document.body.innerHTML = "<div id=\"header\">\n  <div class=\"caps\">Office Board</div>\n  <div id=\"presence\"></div>\n</div>\n\n<div class=\"card\" id=\"cClock\">\n  <div id=\"time\" class=\"serif\">--:--<span id=\"sec\"></span></div>\n  <div id=\"date\"></div>\n  <div id=\"punch\" class=\"none\"></div>\n  <div id=\"ot\"></div>\n</div>\n\n<div class=\"card\" id=\"cWeather\">\n  <h3>\u5929\u6c23</h3>\n  <div id=\"wTop\">\n    <div id=\"wAir\"></div>\n    <div id=\"wIcon\"></div>\n    <div id=\"wTemp\" class=\"serif\">--\u00b0</div>\n    <div id=\"wDesc\">\u8f09\u5165\u4e2d\u2026</div>\n  </div>\n  <div id=\"wMore\"></div>\n  <table id=\"wDaily\"><tr></tr></table>\n</div>\n\n<div class=\"card\" id=\"cToday\">\n  <h3>\u4eca\u5929<span class=\"count\" id=\"todayCount\"></span></h3>\n  <div id=\"today\"><div class=\"empty\">\u884c\u7a0b\u8f09\u5165\u4e2d\u2026</div></div>\n</div>\n\n<div class=\"card\" id=\"cLeave\">\n  <h3><span class=\"ic\"></span>\u5dee\u5047</h3>\n  <div id=\"leave\"><div class=\"empty\">\u8f09\u5165\u4e2d\u2026</div></div>\n</div>\n\n<div class=\"card\" id=\"cNext\">\n  <h3>\u63a5\u4e0b\u4f86</h3>\n  <div id=\"next\"></div>\n</div>\n\n<div class=\"card\" id=\"cal\">\n  <div id=\"calHd\"></div>\n  <table id=\"calTb\"><tbody></tbody></table>\n</div>\n\n<div id=\"footer\" class=\"caps\">\n  <span id=\"status\"></span>\n  <span class=\"right\" id=\"ver\">Schedule \u00b7 Status</span>\n</div>\n<div id=\"ov\"><div id=\"ovc\">\n  <div class=\"k\">STATUS \u00b7 \u76ee\u524d\u72c0\u614b</div>\n  <div id=\"ovText\"></div>\n  <div id=\"ovSub\"></div>\n</div></div>\n<div id=\"away\"><div id=\"awc\">\n  <div class=\"k\" id=\"awK\"></div>\n  <div id=\"awText\"></div>\n  <div id=\"awReason\"></div>\n  <div id=\"awSub\"></div>\n</div></div>\n<div id=\"net\"><div id=\"netc\">\n  <div class=\"k\">NETWORK \u00b7 \u7db2\u8def</div>\n  <div class=\"t\">\u7db2\u8def\u9023\u7dda\u4e2d\u65b7</div>\n  <div class=\"s\">\u53ef\u80fd\u9700\u8981\u91cd\u65b0\u767b\u5165\u516c\u53f8\u7db2\u8def</div>\n  <div class=\"r\">\u767b\u5165\u5f8c\u6bcf\u5206\u9418\u81ea\u52d5\u91cd\u8a66\uff0c\u6062\u5fa9\u9023\u7dda\u5c31\u6703\u56de\u5230\u6b63\u5e38\u756b\u9762</div>\n</div></div>\n<div id=\"sleep\"></div>";
  window.__boardStarted = true;
})();

// ============ \u8a2d\u5b9a ============
var CONFIG = {
  API_URL: '', // \u7559\u7a7a = \u793a\u7bc4\u8cc7\u6599
  ACCESS_KEY: '',   // \u5fc5\u9808\u8207 Code.gs \u7684 ACCESS_KEY \u76f8\u540c
  REFRESH_MIN: 10,           // \u5e7e\u5206\u9418\u66f4\u65b0\u4e00\u6b21
  WORK_DAYS: [1, 2, 3, 4, 5],  // 0=\u65e5 1=\u4e00 \u2026 6=\u516d
  START_HOUR: 7,             // 07:00 \u958b\u59cb\u986f\u793a
  END_HOUR: 18,              // 18:00 \u9ed1\u5c4f
  MAX_TODAY: 4,              // \u300c\u4eca\u5929\u300d\u6700\u591a\u986f\u793a\u5e7e\u7b46\uff08\u8d85\u904e\u6642\u6700\u5f8c\u4e00\u884c\u986f\u793a\u300c\u9084\u6709 N \u7b46\u300d\uff09
  MAX_TODAY_TALL: 6,         // \u6c92\u6709\u5dee\u5047\u5361\u7247\u3001\u300c\u4eca\u5929\u300d\u8b8a\u9ad8\u6642\u7684\u4e0a\u9650
  MAX_LEAVE: 3,              // \u300c\u5dee\u5047\u300d\u6700\u591a\u986f\u793a\u5e7e\u7b46
  MAX_LEAVE_TALL: 8,         // \u4e09\u5f35\u5361\u7247\u6c92\u6709\u540c\u6642\u51fa\u73fe\u3001\u300c\u5dee\u5047\u300d\u8b8a\u9ad8\u6642\u7684\u4e0a\u9650
  AWAY_KINDS: ['\u4f11\u5047', '\u5dee\u88dc', '\u52a0\u88dc', '\u51fa\u5dee', '\u516c\u51fa'], // \u9019\u4e9b\u7a2e\u985e\u5728\u8acb\u5047\u6642\u6bb5\u5167\uff0c\u756b\u9762\u4e2d\u592e\u76f4\u63a5\u986f\u793a\uff08\u65b7\u7db2\u4e5f\u6703\u986f\u793a\uff09
  MAX_NEXT: 10,              // \u300c\u63a5\u4e0b\u4f86\u300d\u6700\u591a\u986f\u793a\u5e7e\u7b46
  IDLE_CALENDAR: true,       // 14 \u5929\u5167\u6c92\u6709\u884c\u7a0b\u4e5f\u6c92\u6709\u5dee\u5047 \u2192 \u53f3\u908a\u63db\u6210\u6708\u66c6\uff08false = \u986f\u793a\u4e09\u5f35\u7a7a\u5361\u7247\uff09
  CAL_WEEKS: 5               // \u6708\u66c6\u5f9e\u672c\u9031\u8d77\u986f\u793a\u5e7e\u9031\uff08\u8981\u548c Code.gs \u7684 CAL_DAYS \u4e00\u81f4\uff09
};
// \u96f2\u7aef\u7248\uff1aSurface \u4e0a\u7684\u555f\u52d5\u6a94\u7528 window.BOARD_CONFIG \u63d0\u4f9b\u7db2\u5740\u8207\u91d1\u9470
if (window.BOARD_CONFIG) { for (var ck in window.BOARD_CONFIG) CONFIG[ck] = window.BOARD_CONFIG[ck]; }
// ==============================

var WEEK = ['\u65e5', '\u4e00', '\u4e8c', '\u4e09', '\u56db', '\u4e94', '\u516d'];
var DAY = 86400000;
var lastData = null, lastOk = 0, lastError = '', pending = null, active = null, retryTimer = null;

function $(id) { return document.getElementById(id); }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function hm(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function dayStart(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------- \u4e0a\u73ed\u6642\u6bb5\u5224\u65b7 ----------
function isActive(d) {
  var h = d.getHours();
  return CONFIG.WORK_DAYS.indexOf(d.getDay()) >= 0 && h >= CONFIG.START_HOUR && h < CONFIG.END_HOUR;
}

// ---------- \u6642\u9418 ----------
function tick() {
  var d = new Date();
  var a = isActive(d);
  if (a !== active) {
    // \u6bcf\u5929\u4e0a\u73ed\u6642\u53ea\u91cd\u65b0\u6293\u8cc7\u6599\u3001\u4e0d\u6574\u9801\u91cd\u65b0\u8f09\u5165\uff1a\u516c\u53f8\u7db2\u8def\u9700\u8981\u91cd\u65b0\u767b\u5165\u6642\uff0c\u756b\u9762\u4ecd\u80fd\u986f\u793a\u63d0\u793a
    active = a;
    $('sleep').style.display = a ? 'none' : 'block';
    if (a) { renderAway(); load(); }
  }
  if (!a) return;
  $('time').firstChild.nodeValue = hm(d);
  $('sec').innerHTML = pad(d.getSeconds());
  $('date').innerHTML = d.getFullYear() + ' \u5e74 ' + (d.getMonth() + 1) + ' \u6708 ' + d.getDate() + ' \u65e5\u3000\u661f\u671f' + WEEK[d.getDay()];
  if (d.getSeconds() === 0) {
    if (lastData) renderBoard();
    renderAway();
    renderPresence(presence); // \u6642\u9593\u5230\u7684\u72c0\u614b\u81ea\u52d5\u6d88\u5931
  }
  updateStatus();
}

// ---------- \u8b80\u53d6\u8cc7\u6599\uff08JSONP\uff0cIE11 \u53ef\u7528\uff09----------
var cbSeq = 0;
function jsonp(extra, ok, fail) {
  var name = '__board_cb_' + (++cbSeq) + '_' + new Date().getTime();
  var s = document.createElement('script');
  var done = false;
  function finish() {
    done = true;
    window[name] = function () {}; // \u903e\u6642\u5f8c\u624d\u56de\u4f86\u7684\u56de\u61c9\u76f4\u63a5\u5ffd\u7565
    if (s.parentNode) s.parentNode.removeChild(s);
  }
  window[name] = function (data) { if (done) return; finish(); ok(data); };
  s.onerror = function () { if (!done) { finish(); fail('\u7121\u6cd5\u9023\u7dda'); } };
  setTimeout(function () { if (!done) { finish(); fail('\u9023\u7dda\u903e\u6642'); } }, 30000);
  s.src = CONFIG.API_URL + '?callback=' + name + '&key=' + encodeURIComponent(CONFIG.ACCESS_KEY) + extra + '&_=' + new Date().getTime();
  document.getElementsByTagName('head')[0].appendChild(s);
}

// \u5b8c\u6574\u8cc7\u6599\uff08\u884c\u7a0b\u3001\u5929\u6c23\u3001\u6253\u5361\u3001\u72c0\u614b\uff09
function load() {
  if (!CONFIG.API_URL) { onData(demoData()); return; }
  if (pending) return;
  pending = true;
  jsonp('', function (d) { pending = null; netOk(true); onData(d); }, function (m) { pending = null; netFail(); onError(m); });
}

// \u53ea\u6293\u72c0\u614b\u8207\u6253\u5361\uff08\u6bcf\u5206\u9418\uff0c\u8b93\u300c\u66ab\u6642\u96e2\u958b\u300d\u7b49\u8a0a\u606f\u5feb\u901f\u51fa\u73fe\uff09
var statusPending = false;
function loadStatus() {
  if (!CONFIG.API_URL || statusPending || pending) return;
  statusPending = true;
  jsonp('&only=status', function (d) {
    statusPending = false; netOk();
    if (d && d.ok) {
      setBackKeys(d.back);
      renderPresence(d.status); renderPunch(d.punch, d.ot);
    }
  }, function () { statusPending = false; netFail(); });
}

// ---------- \u7db2\u8def\u4e2d\u65b7\u63d0\u793a\uff08\u516c\u53f8\u7db2\u8def\u6bcf\u5929\u9700\u91cd\u65b0\u767b\u5165\uff09----------
// \u9023\u7e8c\u5931\u6557 2 \u6b21\u624d\u986f\u793a\uff0c\u907f\u514d\u5076\u723e\u4e00\u6b21\u903e\u6642\u5c31\u8df3\u51fa\u4f86
var netFails = 0;
function netFail() {
  netFails++;
  if (netFails >= 2 && !away) $('net').style.display = 'block'; // \u4f11\u5047\u4e2d\u4e0d\u986f\u793a\u65b7\u7db2\u63d0\u793a
  if (!retryTimer) retryTimer = setTimeout(function () { retryTimer = null; if (active) load(); }, 60000);
}
function netOk(full) {
  if (netFails >= 2 && !full) load(); // \u525b\u6062\u5fa9\u9023\u7dda\uff1a\u99ac\u4e0a\u88dc\u6293\u5b8c\u6574\u8cc7\u6599
  netFails = 0;
  $('net').style.display = 'none';
}

function onData(data) {
  if (!data || !data.ok) { onError(data && data.error ? data.error : '\u8cc7\u6599\u932f\u8aa4'); return; }
  lastData = data; lastOk = new Date().getTime();
  lastError = (data.errors && data.errors.length) ? data.errors.join('; ') : '';
  backKeys = data.back || [];
  renderBoard();
  renderAway();
  renderWeather(data.weather);
  renderAir(data.air);
  renderPunch(data.punch, data.ot);
  renderPresence(data.status);
  updateStatus();
}
function onError(msg) {
  lastError = msg; updateStatus();
  // \u958b\u6a5f\u6642 Wi-Fi \u53ef\u80fd\u9084\u6c92\u9023\u4e0a\uff1a1 \u5206\u9418\u5f8c\u91cd\u8a66
  if (!retryTimer) retryTimer = setTimeout(function () { retryTimer = null; if (active) load(); }, 60000);
}

function updateStatus() {
  var st = $('status');
  var txt = lastOk ? '\u66f4\u65b0\u65bc ' + hm(new Date(lastOk)) : '';
  var stale = lastOk && (new Date().getTime() - lastOk > CONFIG.REFRESH_MIN * 3 * 60000);
  if (lastError || stale || !lastOk) {
    st.className = 'err';
    st.innerHTML = esc((lastError || (lastOk ? '\u8cc7\u6599\u904e\u820a' : '\u7b49\u5f85\u8cc7\u6599')) + (txt ? '\u3000/\u3000' + txt : ''));
  } else {
    st.className = '';
    st.innerHTML = txt + (CONFIG.API_URL ? '' : '\u3000/\u3000\u793a\u7bc4\u8cc7\u6599');
  }
}

// ---------- \u884c\u7a0b ----------
function timeText(e, day) {
  if (e.allDay) return '\u5168\u5929';
  var s = e.start < day ? '\u2026' : hm(new Date(e.start));
  var en = e.end > day + DAY ? '\u2026' : hm(new Date(e.end));
  return s + ' \u2013 ' + en;
}

function renderEvents(events) {
  var now = new Date(), nowT = now.getTime(), today = dayStart(now), tomorrow = today + DAY;
  var todays = [], nexts = [], i, e;
  for (i = 0; i < events.length; i++) {
    e = events[i];
    if (e.start < tomorrow && e.end > today) todays.push(e);
    else if (e.start >= tomorrow) nexts.push(e);
  }

  // \u4eca\u5929
  var html = '', done = 0, max = tall ? CONFIG.MAX_TODAY_TALL : CONFIG.MAX_TODAY;
  for (i = 0; i < todays.length; i++) {
    e = todays[i];
    var cls = 'row', mark = '', tag = '';
    if (!e.allDay && e.end <= nowT) { cls += ' past'; mark = '\u2713'; done++; }
    else if (!e.allDay && e.start <= nowT) { cls += ' now'; tag = '<span class="tag">\u9032\u884c\u4e2d</span>'; }
    if (i < (todays.length > max ? max - 1 : max)) {
      html += '<div class="' + cls + '"><div class="dot">' + mark + '</div>' +
        '<div class="tm">' + timeText(e, today) + tag + '</div>' +
        '<div class="ti">' + esc(e.title) + '</div>' +
        (e.location ? '<div class="lo">' + esc(e.location) + '</div>' : '') + '</div>';
    }
  }
  if (todays.length > max) html += '<div class="empty">\u9084\u6709 ' + (todays.length - max + 1) + ' \u7b46\u2026</div>';
  if (!todays.length) html = '<div class="empty">\u4eca\u5929\u6c92\u6709\u884c\u7a0b</div>';
  $('today').innerHTML = html;
  $('todayCount').innerHTML = todays.length ? done + ' / ' + todays.length : '';

  // \u63a5\u4e0b\u4f86
  html = ''; var lastDay = null;
  for (i = 0; i < nexts.length && i < CONFIG.MAX_NEXT; i++) {
    e = nexts[i];
    var d0 = dayStart(new Date(e.start));
    if (d0 !== lastDay) {
      var dd = new Date(d0), diff = Math.round((d0 - today) / DAY);
      var label = (diff === 1 ? '\u660e\u5929\u3000' : diff === 2 ? '\u5f8c\u5929\u3000' : '') + (dd.getMonth() + 1) + '/' + dd.getDate() + '\uff08' + WEEK[dd.getDay()] + '\uff09';
      html += '<div class="day' + (lastDay === null ? ' first' : '') + '">' + label + '</div>';
      lastDay = d0;
    }
    html += '<div class="nx"><div class="pl">' + (e.allDay ? '\u5168\u5929' : hm(new Date(e.start))) + '</div>' +
      '<div class="bd"><div class="ti">' + esc(e.title) + '</div>' +
      (e.location ? '<div class="lo">' + esc(e.location) + '</div>' : '') + '</div></div>';
  }
  if (!nexts.length) html = '<div class="empty">\u8fd1\u671f\u6c92\u6709\u5176\u4ed6\u884c\u7a0b</div>';
  $('next').innerHTML = html;
}

// ---------- \u5dee\u5047 ----------
function md(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); }
function renderLeave(list) {
  if (!list) { $('cLeave').style.display = 'none'; return; } // \u5f8c\u7aef\u9084\u6c92\u66f4\u65b0\uff1a\u5148\u4e0d\u986f\u793a
  $('cLeave').style.display = 'block';
  var today = dayStart(new Date()), tomorrow = today + DAY, html = '', n = 0, on = false, i, e;
  var max = tall ? CONFIG.MAX_LEAVE_TALL : CONFIG.MAX_LEAVE;
  for (i = 0; i < list.length && n < max; i++) {
    e = list[i];
    if (e.end <= today) continue;
    var isToday = e.start < tomorrow;
    if (isToday) on = true;
    var d0 = dayStart(new Date(e.start)), diff = Math.round((d0 - today) / DAY);
    var label = isToday ? '\u4eca\u5929' : diff === 1 ? '\u660e\u5929' : diff === 2 ? '\u5f8c\u5929' : md(d0) + '\uff08' + WEEK[new Date(d0).getDay()] + '\uff09';
    var last = e.allDay ? e.end - DAY : e.end, multi = dayStart(new Date(last)) > d0, w;
    if (e.allDay) w = multi ? '\u81f3 ' + md(last) : '\u5168\u5929';
    else w = (e.start < today ? '\u2026' : hm(new Date(e.start))) + ' \u2013 ' + (multi ? md(e.end) + ' ' : '') + hm(new Date(e.end));
    if (isBack(e)) w += '\u30fb\u5df2\u8fd4\u56de';
    else if (e.location) w += '\u30fb' + esc(e.location);
    var k = e.kind === '\u51fa\u5dee' ? 'k2' : e.kind === '\u516c\u51fa' ? 'k3' : 'k1';
    html += '<div class="lv' + (isToday ? ' today' : '') + '"><span class="d">' + label + '</span>' +
      '<span class="k ' + k + '">' + esc(e.kind || '\u4f11\u5047') + '</span>' + w + '</div>';
    n++;
  }
  if (!n) html = '<div class="empty">\u8fd1\u671f\u6c92\u6709\u5dee\u5047</div>';
  $('leave').innerHTML = html;
  $('cLeave').className = 'card' + (on ? ' on' : '');
}

// ---------- \u7a7a\u6a94\u6708\u66c6 ----------
// \u570b\u5b9a\u5047\u65e5\uff08\u653f\u5e9c\u884c\u4e8b\u66c6\uff09\u3002\u6bcf\u5e74\u5e74\u5e95\u8981\u88dc\u4e0a\u4e0b\u4e00\u5e74\u5ea6\uff0c\u76ee\u524d\u5230 2028-01-01
var HOLIDAYS = {
  '2026-12-25': '\u884c\u61b2\u7d00\u5ff5\u65e5', '2027-01-01': '\u5143\u65e6', '2027-02-04': '\u5c0f\u5e74\u591c', '2027-02-05': '\u9664\u5915',
  '2027-02-06': '\u6625\u7bc0', '2027-02-07': '\u6625\u7bc0', '2027-02-08': '\u6625\u7bc0', '2027-02-09': '\u88dc\u5047',
  '2027-02-10': '\u88dc\u5047', '2027-02-28': '\u548c\u5e73\u7d00\u5ff5\u65e5', '2027-03-01': '\u88dc\u5047', '2027-04-04': '\u5152\u7ae5\u7bc0',
  '2027-04-05': '\u6e05\u660e\u7bc0', '2027-04-06': '\u88dc\u5047', '2027-04-30': '\u88dc\u5047', '2027-05-01': '\u52de\u52d5\u7bc0',
  '2027-06-09': '\u7aef\u5348\u7bc0', '2027-09-15': '\u4e2d\u79cb\u7bc0', '2027-09-28': '\u6559\u5e2b\u7bc0', '2027-10-10': '\u570b\u6176\u65e5',
  '2027-10-11': '\u88dc\u5047', '2027-10-25': '\u5149\u5fa9\u7bc0', '2027-12-24': '\u88dc\u5047', '2027-12-25': '\u884c\u61b2\u7d00\u5ff5\u65e5',
  '2027-12-31': '\u88dc\u5047', '2028-01-01': '\u5143\u65e6'
};
function overlaps(e, a, b) { return e.start < b && e.end > a; }
// \u53f3\u5074\u5361\u7247\uff1a\u4eca\u5929\uff0f\u5dee\u5047\uff0f\u63a5\u4e0b\u4f86\uff0c\u6709\u5167\u5bb9\u624d\u51fa\u73fe\uff1b14 \u5929\u5167\uff08\u5f8c\u7aef DAYS_AHEAD\uff09\u90fd\u6c92\u6709 \u2192 \u6708\u66c6
var idle = false, tall = false;
function applyLayout() {
  var d = lastData, today = dayStart(new Date()), er = d.errors || [], ev = d.events || [], lv = d.leave, i;
  var nT = 0, nN = 0, nL = 0, fail = !d.events;
  for (i = 0; i < er.length; i++) if (String(er[i]).indexOf('calendar:') === 0) fail = true;
  for (i = 0; i < ev.length; i++) {
    if (overlaps(ev[i], today, today + DAY)) nT++;
    else if (ev[i].start >= today + DAY) nN++;
  }
  for (i = 0; lv && i < lv.length; i++) if (lv[i].end > today) nL++;
  var t = nT > 0, n = nN > 0, l = nL > 0;
  // \u6703\u8b70\u8b80\u53d6\u5931\u6557\uff1a\u4fdd\u7559\u300c\u4eca\u5929\u300d\u300c\u63a5\u4e0b\u4f86\u300d\uff0c\u4e0d\u8981\u8b93\u4eba\u4ee5\u70ba\u6c92\u6709\u6703\u8b70
  if (fail) t = n = true;
  idle = false;
  if (!t && !n && !l) {
    if (lv && CONFIG.IDLE_CALENDAR) idle = true;
    else { t = n = true; l = !!lv; }
  }
  var c = [], k = (t ? 1 : 0) + (n ? 1 : 0) + (l ? 1 : 0);
  if (idle) c.push('idle');
  else {
    if (!t) c.push('h-today');
    if (!l) c.push('h-leave');
    if (!n) c.push('h-next');
    if (k === 1) c.push('one');
    if (k === 2) c.push('two');
    if (k === 1 && (l || nT + nN <= 4)) c.push('big');
  }
  tall = k < 3;
  document.body.className = c.join(' ');
}
function renderBoard() {
  applyLayout();
  renderEvents(lastData.events || []);
  renderLeave(lastData.leave);
  renderIdle();
}
var idleHtml = '';
function renderIdle() {
  if (!idle) return;
  var now = new Date(), today = dayStart(now), i, r, c;
  var cal = lastData.cal || {}, evs = cal.events || lastData.events, lvs = cal.leave || lastData.leave;
  var w = lastData.weather || {}, days = w.days || w.daily || [], wx = {};
  for (i = 0; i < days.length; i++) wx[days[i].date] = days[i];

  // \u53f3\u4e0a\u89d2\uff1a\u4e0b\u4e00\u500b\u884c\u7a0b\uff08\u660e\u5929\u4ee5\u5f8c\uff09
  var nx = cal.next || null;
  for (i = 0; !lastData.cal && !nx && i < evs.length; i++) if (evs[i].start >= today + DAY) nx = evs[i];
  if (nx && nx.start < today + DAY) nx = null;
  var hd = '<div class="m serif">' + (now.getMonth() + 1) + ' \u6708<span class="y">' + now.getFullYear() + '</span></div><div class="n">';
  if (nx) {
    var nd = new Date(nx.start);
    hd += '<b>\u4e0b\u4e00\u500b\u884c\u7a0b</b>' + md(nx.start) + '\uff08' + WEEK[nd.getDay()] + '\uff09' + (nx.allDay ? '\u5168\u5929' : hm(nd)) + '\u3000' + esc(nx.title);
  } else hd += '<b>\u8fd1\u671f\u6c92\u6709\u884c\u7a0b</b>';
  hd += '</div>';

  var html = '<tr>';
  for (i = 0; i < 7; i++) html += '<th>' + WEEK[i] + '</th>';
  html += '</tr>';
  var t = today - now.getDay() * DAY;
  for (r = 0; r < CONFIG.CAL_WEEKS; r++) {
    html += '<tr>';
    for (c = 0; c < 7; c++, t += DAY) {
      var d = new Date(t), key = ymd(t), hol = HOLIDAYS[key], n = 0, kind = '', cls = [], tx = '';
      for (i = 0; i < evs.length; i++) if (overlaps(evs[i], t, t + DAY)) n++;
      for (i = 0; i < lvs.length && !kind; i++) if (overlaps(lvs[i], t, t + DAY)) kind = lvs[i].kind || '\u4f11\u5047';
      if (t === today) cls.push('now'); else if (t < today) cls.push('past');
      if (hol) cls.push('off'); else if (c === 0 || c === 6) cls.push('we');
      var kc = kind === '\u51fa\u5dee' ? 'k2' : kind === '\u516c\u51fa' ? 'k3' : 'k1';
      if (hol) tx += '<div class="t ho">' + hol + '</div>';
      if (hol && n && kind) tx += '<div class="t"><span class="ev">\u6703\u8b70' + n + '</span> <span class="' + kc + '">' + esc(kind) + '</span></div>';
      else {
        if (n) tx += '<div class="t ev">\u25cf \u6703\u8b70 ' + n + ' \u5834</div>';
        if (kind) tx += '<div class="t ' + kc + '">\u25cf ' + esc(kind) + '</div>';
      }
      var f = t >= today ? wx[key] : null;
      if (f) {
        tx += '<div class="ic">' + wmo(f.code)[0] + '</div><div class="w">' + Math.round(f.max) + '\u00b0<i>' + Math.round(f.min) + '\u00b0</i>' +
          (f.rain === null || f.rain === undefined ? '' : '<b>' + f.rain + '%</b>') + '</div>';
      }
      html += '<td class="' + cls.join(' ') + '"><div class="c"><div class="d serif">' +
        (d.getDate() === 1 ? (d.getMonth() + 1) + '/1' : d.getDate()) + '</div>' + tx + '</div></td>';
    }
    html += '</tr>';
  }
  if (hd + html === idleHtml) return;
  idleHtml = hd + html;
  $('calHd').innerHTML = hd;
  $('calTb').innerHTML = '<tbody>' + html + '</tbody>';
}

// \u4f11\u5047\u4e2d\uff1a\u7528\u6700\u5f8c\u4e00\u6b21\u6293\u5230\u7684\u5dee\u5047\u8cc7\u6599\u5224\u65b7\uff08\u524d\u4e00\u5929\u5c31\u5df2\u7d93\u6709\u4eca\u5929\u7684\u8cc7\u6599\uff09\uff0c\u4e0d\u9700\u8981\u7db2\u8def
var away = false, awayE = null, awayStart = 0;
// \u624b\u6a5f\u6309\u904e\u300c\u6211\u56de\u4f86\u4e86\u300d\u7684\u5dee\u5047\uff1a\u4e0d\u518d\u986f\u793a\u4e2d\u592e\u756b\u9762
var backKeys = [];
function isBack(e) { return !!e.key && backKeys.indexOf(e.key) >= 0; }
function setBackKeys(keys) {
  keys = keys || [];
  if (keys.join('|') === backKeys.join('|')) return;
  backKeys = keys;
  if (lastData) renderLeave(lastData.leave);
  renderAway();
}
function renderAway() {
  var list = lastData && lastData.leave, nowT = new Date().getTime(), t0 = dayStart(new Date()), H = 3600000;
  var e = null, s, en, i;
  for (i = 0; list && i < list.length; i++) {
    if (CONFIG.AWAY_KINDS.indexOf(list[i].kind) < 0 || isBack(list[i])) continue;
    s = list[i].start; en = list[i].end;
    if (!list[i].allDay) {
      // \u4f11\u5047\u985e 09:00 \u524d\u958b\u59cb \u2192 \u5f9e\u65e9\u4e0a\u958b\u6a5f\uff0807:00\uff09\u5c31\u986f\u793a\uff1b\u51fa\u5dee\u3001\u516c\u51fa\u7167\u5be6\u969b\u958b\u59cb\u6642\u9593
      // 16:00 \u5f8c\u7d50\u675f \u2192 \u986f\u793a\u5230\u9ed1\u5c4f
      if (s > t0 && s <= t0 + 9 * H && list[i].kind !== '\u51fa\u5dee' && list[i].kind !== '\u516c\u51fa') s = t0;
      if (en < t0 + DAY && en >= t0 + 16 * H) en = t0 + DAY;
    }
    if (s <= nowT && en > nowT) { e = list[i]; break; }
  }
  awayE = e; awayStart = e ? s : 0;
  if (!e) { applyOverlays(); return; }
  var out = e.kind === '\u51fa\u5dee' || e.kind === '\u516c\u51fa', sub;
  if (e.allDay) {
    var last = e.end - DAY;
    sub = dayStart(new Date(last)) > dayStart(new Date(e.start))
      ? md(e.start) + '\uff08' + WEEK[new Date(e.start).getDay()] + '\uff09\u2013 ' + md(last) + '\uff08' + WEEK[new Date(last).getDay()] + '\uff09'
      : '\u4eca\u5929\u5168\u5929';
  } else if (s <= t0 && en >= t0 + DAY) {
    sub = dayStart(new Date(e.end - 1)) > dayStart(new Date(e.start))
      ? md(e.start) + '\uff08' + WEEK[new Date(e.start).getDay()] + '\uff09\u2013 ' + md(e.end) + '\uff08' + WEEK[new Date(e.end).getDay()] + '\uff09'
      : '\u4eca\u5929\u5168\u5929';
  } else {
    sub = hm(new Date(e.start)) + ' \u2013 ' + hm(new Date(e.end));
  }
  if (out && e.location) sub += '\u30fb' + esc(e.location);
  $('awK').innerHTML = out ? 'OUT \u00b7 \u5916\u51fa\u4e2d' : 'AWAY \u00b7 \u4eca\u65e5\u4e0d\u5728';
  $('awText').innerHTML = esc(e.kind);
  $('awReason').innerHTML = out && e.reason ? esc(e.reason) : '';
  $('awc').className = out && e.reason ? 'has-reason' : '';
  $('awSub').innerHTML = sub;
  applyOverlays();
}

// \u4e2d\u592e\u756b\u9762\u512a\u5148\u9806\u5e8f\uff1a\u5dee\u5047 > \u81ea\u52d5\u300c\u6703\u8b70\u4e2d\u300d\uff1b\u4f46\u5dee\u5047\u958b\u59cb\u5f8c\u624d\u7528\u624b\u6a5f\u8a2d\u5b9a\u7684\u72c0\u614b\uff08\u4f8b\u5982\u63d0\u65e9\u56de\u4f86\uff09> \u5dee\u5047
function applyOverlays() {
  var p = presenceLive;
  var showAway = !!awayE && !(p && !p.auto && p.set >= awayStart);
  if (showAway) p = null;
  $('away').style.display = showAway ? 'block' : 'none';
  $('ov').style.display = p ? 'block' : 'none';
  away = !!awayE;
  if (away) $('net').style.display = 'none'; // \u5dee\u5047\u4e2d\u4e0d\u63d0\u793a\u65b7\u7db2
}

// ---------- \u5929\u6c23 ----------
var C_SUN = '#e8c872', C_CLOUD = '#8a8275', C_RAIN = '#d4af37';
function svg(inner) { return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }
function sunG(cx, cy, r) {
  var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + C_SUN + '"/>';
  for (var i = 0; i < 8; i++) {
    var a = i * Math.PI / 4, r1 = r + 5, r2 = r + 10;
    s += '<line x1="' + (cx + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (cy + r1 * Math.sin(a)).toFixed(1) +
      '" x2="' + (cx + r2 * Math.cos(a)).toFixed(1) + '" y2="' + (cy + r2 * Math.sin(a)).toFixed(1) +
      '" stroke="' + C_SUN + '" stroke-width="3" stroke-linecap="round"/>';
  }
  return s;
}
function cloudG(dy) {
  dy = dy || 0;
  return '<g fill="' + C_CLOUD + '"><circle cx="24" cy="' + (36 + dy) + '" r="10"/><circle cx="36" cy="' + (30 + dy) +
    '" r="13"/><circle cx="46" cy="' + (38 + dy) + '" r="9"/><rect x="14" y="' + (36 + dy) + '" width="41" height="11" rx="5.5"/></g>';
}
function drops(color, dot) {
  var s = '';
  for (var i = 0; i < 3; i++) {
    var x = 22 + i * 10;
    s += dot ? '<circle cx="' + x + '" cy="54" r="2.5" fill="' + color + '"/>'
             : '<line x1="' + x + '" y1="50" x2="' + (x - 3) + '" y2="58" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
  }
  return s;
}
// WMO weather code \u2192 [\u5716\u793a, \u4e2d\u6587]
function wmo(c) {
  if (c === 0) return [svg(sunG(32, 32, 12)), '\u6674'];
  if (c === 1) return [svg(sunG(32, 32, 12)), '\u5927\u81f4\u6674\u6717'];
  if (c === 2) return [svg(sunG(22, 22, 9) + cloudG(4)), '\u591a\u96f2\u6642\u6674'];
  if (c === 3) return [svg(cloudG(0)), '\u9670'];
  if (c === 45 || c === 48) return [svg(cloudG(-6) + '<g stroke="' + C_CLOUD + '" stroke-width="3" stroke-linecap="round"><line x1="14" y1="50" x2="50" y2="50"/><line x1="20" y1="57" x2="44" y2="57"/></g>'), '\u6709\u9727'];
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return [svg(cloudG(-6) + drops(C_RAIN)), c >= 65 && c <= 67 || c === 82 ? '\u5927\u96e8' : (c <= 57 ? '\u6bdb\u6bdb\u96e8' : '\u96e8')];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return [svg(cloudG(-6) + drops('#c9c0b0', true)), '\u96ea'];
  if (c >= 95) return [svg(cloudG(-6) + '<polygon points="34,44 26,56 32,56 28,64 40,50 34,50 38,44" fill="' + C_SUN + '"/>'), '\u96f7\u96e8'];
  return [svg(cloudG(0)), ''];
}

// ---------- \u81e8\u6642\u72c0\u614b ----------
var presence = null, presenceLive = null;
function renderPresence(st) {
  presence = st || null;
  var el = $('presence'), now = new Date();
  if (st && st.until && st.until <= now.getTime()) st = null;
  if (st && dayStart(new Date(st.set)) !== dayStart(now)) st = null;
  presenceLive = st || null;
  if (!st) { el.innerHTML = ''; applyOverlays(); return; }
  var sub = st.until ? '\u81f3 ' + hm(new Date(st.until)) : hm(new Date(st.set)) + ' \u8d77';
  el.innerHTML = '<span class="pd"></span>' + esc(st.text) + '<span class="sub">' + sub + '</span>';
  // \u4e2d\u592e\u6d6e\u5c64\uff1a\u5b57\u6578\u591a\u6642\u81ea\u52d5\u7e2e\u5c0f\u5b57\u7d1a
  var len = st.text.length;
  $('ovText').style.fontSize = Math.max(5.5, Math.min(12, len <= 8 ? 92 / len : 160 / len)) + 'vh';
  $('ovText').innerHTML = esc(st.text);
  // \u81ea\u52d5\u5075\u6e2c\u7684\u6703\u8b70\uff1a\u986f\u793a\u6703\u8b70\u6642\u6bb5
  $('ovSub').innerHTML = st.auto ? hm(new Date(st.start)) + ' \u2013 ' + hm(new Date(st.end))
    : st.until ? '\u9810\u8a08 ' + hm(new Date(st.until)) + ' \u56de\u4f86' : hm(new Date(st.set)) + ' \u8d77';
  applyOverlays();
}

// ---------- \u4e0a\u73ed\u6253\u5361 ----------
// \u9810\u8a08\u4e0b\u73ed\uff1a2026/12/31 \u524d\u6700\u65e9 07:30 \u4e0a\u73ed\uff1b2027/1/1 \u8d77\u6700\u65e9 07:00\u3002\u4e0a\u73ed\u6eff 9 \u5c0f\u6642\uff08\u542b\u5348\u4f11\uff09\u3002
// \u4f8b\uff1a07:36 \u4e0a\u73ed \u2192 16:36 \u4e0b\u73ed\uff1b07:10 \u4e0a\u73ed\uff082026 \u5e74\uff09\u2192 \u4ee5 07:30 \u8a08 \u2192 16:30 \u4e0b\u73ed\u3002
function offTime(t) {
  var d = new Date(t);
  d.setSeconds(0, 0);
  var earliest = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 7, 30);
  if (d.getFullYear() >= 2027) earliest.setMinutes(0);
  var start = Math.max(d.getTime(), earliest.getTime());
  return start + 9 * 3600000;
}

// \u52a0\u73ed\uff1a\u6b63\u5e38\u4e0b\u73ed\u5f8c\u4f11\u606f 30 \u5206\u9418\u624d\u958b\u59cb\uff08\u52de\u57fa\u6cd5\uff1a\u9023\u7e8c\u5de5\u4f5c 4 \u5c0f\u6642\u4f11\u606f 30 \u5206\uff09
// \u4f8b\uff1a07:37 \u4e0a\u73ed \u2192 16:37 \u4e0b\u73ed \u2192 \u4f11\u606f\u5230 17:07 \u2192 \u52a0\u73ed 1 \u5c0f\u6642 = 17:07\u201318:07
function renderOt(t, hours) {
  var el = $('ot');
  $('cClock').className = hours ? 'card has-ot' : 'card';
  if (!hours) { el.style.display = 'none'; return; }
  var h = (hours % 1 ? hours.toFixed(1) : String(hours)) + ' \u5c0f\u6642';
  if (t && dayStart(new Date(t)) === dayStart(new Date())) {
    var s = offTime(t) + 30 * 60000;
    el.innerHTML = '<span class="lb">\u52a0\u73ed</span>' + hm(new Date(s)) + ' \u2013 ' + hm(new Date(s + hours * 3600000)) + '<span class="h">' + h + '</span>';
  } else {
    el.innerHTML = '<span class="lb">\u52a0\u73ed</span>' + h;
  }
  el.style.display = 'block';
}

function renderPunch(t, ot) {
  renderOt(t, ot);
  var el = $('punch');
  if (t && dayStart(new Date(t)) === dayStart(new Date())) {
    el.className = '';
    el.innerHTML = '<span class="lb">\u4e0a\u73ed</span>' + hm(new Date(t)) +
      '<span class="lb off">\u4e0b\u73ed</span>' + hm(new Date(offTime(t)));
  } else {
    el.className = 'none';
    el.innerHTML = '<span class="lb">\u4e0a\u73ed</span>\u5c1a\u672a\u6253\u5361';
  }
}

// ---------- \u7a7a\u6c23\u54c1\u8cea\uff08AQI \u5206\u7d1a\u6cbf\u7528\u74b0\u5883\u90e8\u540d\u7a31\uff09----------
function aqiLevel(v) {
  if (v <= 50)  return ['\u826f\u597d', '#7fb069'];
  if (v <= 100) return ['\u666e\u901a', '#e8c872'];
  if (v <= 150) return ['\u5c0d\u654f\u611f\u65cf\u7fa4\u4e0d\u5065\u5eb7', '#e0894a'];
  if (v <= 200) return ['\u5c0d\u6240\u6709\u65cf\u7fa4\u4e0d\u5065\u5eb7', '#e07a6f'];
  if (v <= 300) return ['\u975e\u5e38\u4e0d\u5065\u5eb7', '#a77fd0'];
  return ['\u5371\u5bb3', '#b5654f'];
}
// \u4e0d\u986f\u793a\u7b49\u7d1a\u6587\u5b57\uff0c\u53ea\u7528 AQI \u6578\u5b57\u984f\u8272\u8868\u793a\uff1b\u8d85\u904e 100 \u6642\u5929\u6c23\u5361\u7247\u5916\u6846\u4e5f\u8b8a\u8272
function renderAir(a) {
  var el = $('wAir'), card = $('cWeather');
  if (!a || a.aqi === null || a.aqi === undefined) { el.style.display = 'none'; card.style.borderColor = ''; return; }
  var v = Math.round(a.aqi), lv = aqiLevel(v);
  card.style.borderColor = v > 100 ? lv[1] : '';
  var sub = [];
  if (a.pm25 !== null && a.pm25 !== undefined) sub.push('PM2.5 ' + Math.round(a.pm25));
  if (a.site) sub.push(esc(a.site) + '\u7ad9');
  el.innerHTML = '<div class="k">\u7a7a\u6c23\u54c1\u8cea AQI</div>' +
    '<div class="v serif" style="color:' + lv[1] + '">' + v + '</div>' +
    '<div class="s">' + sub.join('\u30fb') + '</div>';
  el.style.display = 'block';
}

function renderWeather(w) {
  if (!w) return;
  var cur = wmo(w.code);
  $('wIcon').innerHTML = cur[0];
  $('wTemp').innerHTML = Math.round(w.temp) + '\u00b0';
  $('wDesc').innerHTML = cur[1];
  $('wMore').innerHTML = '<span>\u9ad4\u611f ' + Math.round(w.feels) + '\u00b0</span><span>\u6fd5\u5ea6 ' + w.humidity + '%</span>' +
    (w.daily && w.daily[0] ? '<span>\u964d\u96e8 ' + w.daily[0].rain + '%</span>' : '');
  var row = '';
  for (var i = 1; i < (w.daily || []).length && i < 4; i++) {
    var d = w.daily[i], p = d.date.split('-');
    var dt = new Date(+p[0], +p[1] - 1, +p[2]);
    row += '<td>' + (i === 1 ? '\u660e\u5929' : '\u9031' + WEEK[dt.getDay()]) +
      '<div class="fc">' + wmo(d.code)[0] + '</div>' +
      '<span class="hi">' + Math.round(d.max) + '\u00b0</span> / ' + Math.round(d.min) + '\u00b0' +
      '<div class="rain">\u964d\u96e8 ' + d.rain + '%</div></td>';
  }
  $('wDaily').innerHTML = '<tbody><tr>' + row + '</tr></tbody>';
}

// ---------- \u793a\u7bc4\u8cc7\u6599\uff08API_URL \u7559\u7a7a\u6642\u4f7f\u7528\uff09----------
function demoData() {
  var t = dayStart(new Date()), H = 3600000;
  return {
    ok: true,
    events: [
      { title: '\u90e8\u9580\u9031\u6703', start: t + 9 * H, end: t + 10 * H, allDay: false, location: '3F \u6703\u8b70\u5ba4' },
      { title: '\u5c08\u6848\u9032\u5ea6\u6aa2\u8a0e', start: t + 10.5 * H, end: t + 12 * H, allDay: false, location: '3F \u6703\u8b70\u5ba4' },
      { title: '\u6559\u5b78\u7814\u7a76\u6703', start: t + 13.5 * H, end: t + 15 * H, allDay: false, location: '2F \u5c0f\u6703\u8b70\u5ba4' },
      { title: '\u4f9b\u61c9\u5546\u4f86\u8a2a', start: t + DAY + 10 * H, end: t + DAY + 11 * H, allDay: false, location: '1F \u63a5\u5f85\u5ba4' },
      { title: '\u793e\u5718 15', start: t + DAY + 13 * H, end: t + DAY + 14 * H, allDay: false, location: '' },
      { title: '\u6d88\u9632\u6f14\u7df4\u8aaa\u660e\u6703', start: t + 3 * DAY + 14 * H, end: t + 3 * DAY + 15 * H, allDay: false, location: '\u5168\u68df' },
      { title: '\u5168\u5e02\u6a21\u64ec\u8003', start: t + 4 * DAY, end: t + 5 * DAY, allDay: true, location: '' }
    ],
    leave: [
      { kind: '\u52a0\u88dc', start: t + 15 * H, end: t + 17 * H, allDay: false, location: '' },
      { kind: '\u51fa\u5dee', start: t + 4 * DAY, end: t + 7 * DAY, allDay: true, location: '\u9ad8\u96c4' },
      { kind: '\u516c\u51fa', start: t + 6 * DAY + 13.5 * H, end: t + 6 * DAY + 17 * H, allDay: false, location: '\u53f0\u5317' }
    ],
    punch: t + 7 * H + 37 * 60000,
    ot: 1,
    status: { text: '\u958b\u6703\u4e2d', set: new Date().getTime() - 10 * 60000, until: new Date().getTime() + 50 * 60000 },
    air: { aqi: 128, pm25: 47, status: '\u5c0d\u654f\u611f\u65cf\u7fa4\u4e0d\u5065\u5eb7', site: '\u677e\u5c71' },
    weather: { temp: 21.4, feels: 20.8, humidity: 72, code: 2, daily: [
      { date: ymd(t), code: 2, max: 24, min: 17, rain: 20 },
      { date: ymd(t + DAY), code: 61, max: 22, min: 16, rain: 70 },
      { date: ymd(t + 2 * DAY), code: 3, max: 20, min: 15, rain: 30 },
      { date: ymd(t + 3 * DAY), code: 0, max: 23, min: 15, rain: 10 }
    ]}
  };
}
function ymd(t) { var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

// ---------- \u81ea\u52d5\u66f4\u65b0\uff08\u96f2\u7aef\u7248\u624d\u555f\u7528\uff09----------
// \u6bcf\u5206\u9418\u8b80 GitHub \u4e0a\u7684 version.js\uff1b\u7248\u672c\u4e0d\u540c\u5c31\u91cd\u65b0\u8f09\u5165\uff0810 \u5206\u9418\u5167\u6700\u591a\u4e00\u6b21\uff0c\u907f\u514d CDN \u5feb\u53d6\u9020\u6210\u91cd\u8907\u5237\u65b0\uff09
if (window.BOARD_BASE && typeof BOARD_VERSION !== 'undefined') {
  window.__boardVersion = function (v) {
    if (!v || v === BOARD_VERSION) return;
    var last = +((window.name || '').split('reload:')[1] || 0), now = new Date().getTime();
    if (now - last > 10 * 60000) { window.name = 'reload:' + now; location.reload(); }
  };
  setInterval(function () {
    if (!active) return;
    var s = document.createElement('script');
    s.onload = s.onerror = function () { if (s.parentNode) s.parentNode.removeChild(s); };
    s.src = window.BOARD_BASE + 'version.js?_=' + new Date().getTime();
    document.getElementsByTagName('head')[0].appendChild(s);
  }, 60000);
}

// \u53f3\u4e0b\u89d2\u986f\u793a\u7248\u672c\uff0c\u65b9\u4fbf\u78ba\u8a8d\u7dda\u4e0a\u66f4\u65b0\u662f\u5426\u751f\u6548
if (typeof BOARD_VERSION !== 'undefined') $('ver').innerHTML = 'Schedule \u00b7 Status \u00b7 ' + BOARD_VERSION;

// ---------- \u555f\u52d5 ----------
tick();
setInterval(tick, 1000);
setInterval(function () { if (active) load(); }, CONFIG.REFRESH_MIN * 60000);
setInterval(function () { if (active) loadStatus(); }, 60000);

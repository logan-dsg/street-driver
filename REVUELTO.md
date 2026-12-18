# Street Driver 5.0.5 Preview
Revuelto, ID 43, S+, 1 800 000 CR. ВАЗ остаётся стартовым автомобилем.
Игровые меши и миниатюра встроены в revuelto.js. Отдельная GLB содержит оси деталей без клипов анимации. В игре движение рассчитывается в car.js и revuelto.js. Материалы упрощены. Полный салон рисуется при осмотре и в режиме камеры 3, моторный отсек пропускается в отражениях. Двери, крышки и колёса работают отдельно. Звук синтезирован. Передачи и масса в движении оценочные.
Проверка через node test-revuelto.cjs с установленным @napi-rs/canvas. Виртуальная среда, заглушка WebGL. На сухой прямой при 120 шагах/с получены 2,51 с до 100, 6,91 с до 200 и 351 км/ч. Проверены покупка, повторная покупка, тест-драйв, перезапуск, индексы и вызовы рендера в 21 положении панелей. В Blender проверены 3 ракурса. Нет проверки на реальном телефоне, полного контроля пересечений, сетевого заезда и длительного прогона. Предыдущие отчёты относятся к старым версиям.
test-controls.cjs PASS
test-economy.cjs PASS
test-codes.cjs PASS
test-granta.cjs PASS
test-budget.cjs PASS
test-living.cjs PASS
test-impact.cjs PASS
test-load.cjs PASS
test-lobby.cjs PASS
test-journey.cjs PASS
test-geometry.cjs PASS
test-migration.cjs PASS
test-modes.cjs PASS
test-mounts.cjs PASS
test-panels.cjs PASS
test-pair.cjs PASS
test-perf.cjs PASS
test-rear.cjs PASS
test-signals.cjs PASS
test-start.cjs PASS
test-revuelto.cjs PASS
test-steering.cjs PASS
test-tokyo.cjs PASS
test-release.cjs PASS
test-turn.cjs PASS
test-stock.cjs PASS
test-ui.cjs PASS
test-wheels.cjs PASS
test-vaz.cjs PASS
test.mjs PASS
test-route.cjs PASS
test-view.cjs PASS
test-rapier.cjs PASS
test-endurance.cjs NOT TESTED

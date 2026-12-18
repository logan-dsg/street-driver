'use strict';
// Translations for primary interface labels.
const words={};
for(let row of `По региону|Regional|Аз рӯи минтақа
Ливень|Downpour|Борони сахт
Снег|Snow|Барф
Пыль|Dust|Чанг
Морось|Drizzle|Борони майда
Мегаполис|Metropolis|Шаҳр
Снежные горы|Snow peaks|Кӯҳҳои барфӣ
Пустыня|Desert|Биёбон
Джунгли|Jungle|Ҷангал
Побережье|Coast|Соҳил
Старт|Start|Оғоз
Смена зон|Zone length|Ивази минтақа
Без смены|Fixed|Бе тағйир
600 м|600 m|600 м
1,2 км|1.2 km|1,2 км
2,4 км|2.4 km|2,4 км
ИГРАТЬ|PLAY|БОЗӢ
Гараж|Garage|Гараж
Свет и физика|Lighting & handling|Рӯшноӣ ва идоракунӣ
Свечение|Bloom|Дурахш
Частицы|Particles|Зарраҳо
Тени машин|Car shadows|Сояи мошинҳо
Отражения|Reflections|Инъикос
Световые лучи|Light shafts|Нурҳо
Разрешение|Resolution|Ҳалли тасвир
Зеркало в салоне|Rear-view mirror|Оинаи ақиб
Режим езды|Drive mode|Реҷаи рондан
Замеры разгона|Acceleration timer|Вақти суръатгирӣ
Вибрация камеры|Camera shake|Ларзиши камера
Перестроения|Lane changes|Ивази хат
Комфорт|Comfort|Бароҳат
Спорт|Sport|Варзиш
Трек|Track|Пойга
Мало|Low|Кам
Средне|Medium|Миёна
Много|High|Зиёд
Все авто|All cars|Ҳамаи мошинҳо
Спереди|Front|Аз пеш
Сбоку|Side|Аз паҳлу
Сзади|Rear|Аз қафо
Проведите в сторону или вверх для осмотра|Drag sideways or up to inspect|Барои дидан ба паҳлу ё боло кашед
Настройки|Settings|Танзимот
Рекорды|Records|Рекордҳо
Выбор режима|Choose event|Интихоби реҷа
Свободная езда|Free drive|Рондани озод
На время|Time trial|Барои вақт
Гонка|Race|Мусобиқа
Дрифт|Drift|Дрифт
Без финиша и соперников|No finish or rivals|Бе марра ва рақибон
Один круг на лучший результат|One timed lap|Як давр барои натиҷаи беҳтарин
Два круга против трёх соперников|Two laps against three rivals|Ду давр бо се рақиб
Максимум очков за один круг|Score as much as possible in one lap|Дар як давр холҳои зиёд гиред
Бесконечное шоссе|Endless highway|Шоҳроҳи беохир
Город   /   Свободный маршрут|City   /   Free roam|Шаҳр   /   Масири озод
Драг   /   402 м|Drag   /   402 m|Драг   /   402 м
Драг   /   804 м|Drag   /   804 m|Драг   /   804 м
Радар   /   1 км|Speed trap   /   1 km|Радар   /   1 км
Погоня   /   60 с|Chase   /   60 s|Таъқиб   /   60 с
Карьера   /   6 этапов|Career   /   6 events|Карйера   /   6 марҳила
Сеть   /   2 игрока|LAN   /   2 players|Шабака   /   2 бозигар
Машин на 680 м|Cars per 680 m|Мошин дар 680 м
Лимит игрока|Speed limiter|Ҳадди суръат
Скорость потока|Traffic speed|Суръати ҳаракат
Движение|Traffic|Ҳаракат
Попутное|One way|Ҳамсамт
Встречное|Two way|Дусамта
Камера|Camera|Камера
Салон|Cockpit|Дарун
Салон и обзор|Cockpit and view|Салон ва намо
Высота посадки|Seat height|Баландии курсӣ
Сдвиг вперёд|Seat offset|Ҷойи курсӣ
Свайп вправо|Swipe right|Лағжиш ба рост
Тянуть кадр|Drag scene|Кадрро кашед
Взгляд вправо|Look right|Нигоҳ ба рост
Зеркала|Mirrors|Оинаҳо
Минимальный интерфейс|Minimal HUD|Намои сода
Сбросить посадку|Reset seat|Барқарор кардани курсӣ
Включить салон|Use cockpit|Намо аз салон
«Тянуть кадр» — салон движется за пальцем. Правый стик всегда задаёт направление взгляда.|Drag scene moves the cabin with your finger. The right stick controls the direction of your gaze.|Дар реҷаи кашиш салон аз паси ангушт меравад. Ҷойстики рост самти нигоҳро муайян мекунад.
Погоня|Chase|Аз қафо
Дальняя|Far|Дур
Капот|Hood|Капот
Бампер|Bumper|Бампер
Погода|Weather|Обу ҳаво
Сухо|Dry|Хушк
Мокро|Wet|Тар
После дождя|After rain|Баъд аз борон
Дождь|Rain|Борон
Туман|Fog|Туман
Смена суток|Day cycle|Гардиши шабу рӯз
Утро|Morning|Субҳ
Закат|Sunset|Ғуруб
Ночь|Night|Шаб
Освещение|Lighting|Рӯшноӣ
ВЫЕХАТЬ НА ШОССЕ|START HIGHWAY|БА ШОҲРОҲ БАРОЕД
Мастерская|Workshop|Устохона
Стиль и настройка|Style & setup|Намуд ва танзим
Графика|Graphics|Графика
Низкая|Low|Паст
Средняя|Medium|Миёна
Высокая|High|Баланд
Ультра|Ultra|Ултра
Чувствительность|Sensitivity|Ҳассосият
Помощь в поворотах|Steering assist|Ёрӣ дар гардиш
Звук|Sound|Садо
Показывать FPS|Show FPS|Намоиши FPS
Руль|Steering|Фармон
Ползунок|Slider|Лағжанда
Кнопки|Buttons|Тугмаҳо
Подсказки на трассе|Racing line|Роҳнамо
Мир и управление|World & controls|Ҷаҳон ва идора
Время|Time|Вақт
Лимит FPS|Frame cap|Ҳадди FPS
Громкость|Volume|Баландии садо
Вибрация|Vibration|Ларзиш
Наклон телефона|Tilt steering|Хамкунии телефон
Стабилизация ESP|Stability control|Устуворӣ ESP
Контроль тяги|Traction control|Назорати кашиш
Коробка передач|Transmission|Қуттии суръат
Автомат|Auto|Худкор
Ручная|Manual|Дастӣ
Трафик на шоссе|Highway traffic|Ҳаракати шоҳроҳ
Направление|Direction|Самт
Размер кнопок|Button size|Андозаи тугмаҳо
Язык меню|Menu language|Забони меню
Размещение кнопок|Button layout|Ҷойи тугмаҳо
Сохранить|Save|Сабт
Сброс|Reset|Аз нав
Вкл|On|Фаъол
Выкл|Off|Хомӯш
Да|Yes|Ҳа
Нет|No|Не
Пауза|Pause|Таваққуф
Продолжить|Resume|Идома
Заново|Restart|Аз нав
В главное меню|Main menu|Менюи асосӣ
Фоторежим|Photo mode|Реҷаи акс
Повтор|Replay|Такрор
Выйти из повтора|Exit replay|Баромад
Ещё заезд|Race again|Боз як бор
Карта города|City map|Харитаи шаҳр
Назад|Back|Бозгашт
Скрыть UI|Hide UI|Пинҳон
НАЗАД|LOOK BACK|БА ҚАФО
Задний ход|Reverse|Ақибгард
ТОРМОЗИ|BRAKE|БОЗДОР
ДРИФТ|DRIFT|ДРИФТ
ПОЗИЦИЯ|POSITION|ҶОЙ
Двигатель|Engine|Муҳаррик
Шины|Tyres|Шинаҳо
Тормоза|Brakes|Тормозҳо
Нитро|Nitro|Нитро
Покрытие|Finish|Рӯйпӯш
Тонировка|Window tint|Тирагӣ
Подсветка|Underglow|Равшанӣ
Занижение|Lowering|Пасткунӣ
Красный|Red|Сурх
Зелёный|Green|Сабз
Синий|Blue|Кабуд
Свой цвет|Custom colour|Ранги худ
Полосы|Stripes|Хатҳо
Номер TJ|Plate TJ|Рақами TJ
Развал|Camber|Майл
Передачи|Gear ratios|Фишангҳо
Карьера   /   Душанбе|Career   /   Dushanbe|Карйера   /   Душанбе
Разминка|Warm-up|Машқ
В потоке|Rush hour|Дар ҳаракат
Боком|Sideways|Паҳлуӣ
Кольцо|Circuit|Давр
Отрыв|Escape|Фирор
Финал|Final|Финал
402 м быстрее 15 с|402 m in under 15 s|402 м дар камтар аз 15 с
На отметке 1 км — 185 км/ч|Reach 185 km/h at 1 km|Дар 1 км ба 185 км/с расед
Набрать 750 очков за круг|Score 750 drift points|Дар як давр 750 хол гиред
Круг быстрее 72 с|Lap in under 72 s|Давр дар камтар аз 72 с
Продержаться 60 секунд|Survive 60 seconds|60 сония тоб оред
Выиграть гонку|Win the race|Ғолиб шавед
ПРОЙДЕНО|COMPLETE|ИҶРО ШУД
ЗАКРЫТО|LOCKED|БАСТА
Финиш|Finish|Марра
Победа|Victory|Ғалаба
Заезд проигран|Race lost|Бохт
Этап пройден|Stage complete|Марҳила анҷом ёфт
Попробуйте ещё|Try again|Боз кӯшиш кунед`.split('\n')){
 let [ru,en,tj]=row.split('|');words[ru]=[ru,en,tj]
}
for(let row of `Гараж и тюнинг|Garage & tuning|Гараж ва танзим
БЫСТРЫЙ ДОСТУП|SHORTCUTS|ДАСТРАСИИ ЗУД
Шоссе|Highway|Шоҳроҳ
Вдвоём|Two players|Ду бозигар
Выбор машины|Select a car|Интихоби мошин
Машина|Car|Мошин
Кузов|Body|Кузов
Мотор|Engine|Муҳаррик
Ходовая|Chassis|Шасси
Цвет|Paint|Ранг
Каталог|All cars|Феҳрист
Улучшения|Upgrades|Такмил
Кольцо|Circuit|Давр
Открытая дорога|Open road|Роҳи кушод
Испытания|Challenges|Озмоишҳо
Заезд|Race|Мусобиқа
Дорога|Road|Роҳ
Трафик|Traffic|Нақлиёт
Время|Time|Вақт
Помощники|Assists|Ёварҳо
НА СТАРТ|START|ОҒОЗ
ВАШ ЗАЕЗД|YOUR RACE|МУСОБИҚАИ ШУМО
Количество полос|Lanes|Шумораи хатҳо
Управление|Controls|Идоракунӣ
Вождение|Driving|Ронандагӣ
Эффекты|Effects|Эффектҳо
Симуляция|Simulation|Симулятсия
Звук и язык|Audio & language|Садо ва забон
Сохраняется автоматически|Auto-save enabled|Худкор захира мешавад
Назад|Back|Бозгашт
Готово|Done|Тайёр
Отмена|Cancel|Бекор кардан
Купить|Buy|Харидан
Понятно|OK|Фаҳмо
Раскладка|Layout|Ҷойгиркунӣ
Изменить|Edit|Тағйир додан
Настроить цвет и полосы|Customize paint & stripes|Ранг ва хатҳо
Спереди|Front|Пеш
Сбоку|Side|Паҳлу
Сзади|Rear|Қафо
Повороты|Curves|Гардишҳо
Рельеф|Terrain|Релеф
Погода на шоссе|Highway weather|Обу ҳавои шоҳроҳ
Качество графики|Graphics quality|Сифати графика
Час пик по времени старта|Rush hour at start|Соати серодам
Смена локаций|Region interval|Ивази минтақаҳо
Частые|Frequent|Зиёд
Прямая|Straight|Рост
Плавные|Gentle|Ҳамвор
Транспорт|Vehicles|Нақлиёт
Часы|Clock|Соат
Без трафика|No traffic|Бе нақлиёт`.split('\n')){
 let [ru,en,tj]=row.split('|');words[ru]=[ru,en,tj]
}
for(const label of `Настроить заезд|Set up drive|Танзими сафар
Свободный город|City drive|Сайри шаҳр
Душанбе · Свободная езда|Dushanbe · Free roam|Душанбе · Сайри озод
Душанбе → Худжанд · 12 км|Dushanbe → Khujand · 12 km|Душанбе → Хуҷанд · 12 км
Карьера|Career|Карйера
Онлайн · вдвоём|Online · 2 players|Онлайн · 2 бозигар
Драг · 402 м|Drag · 402 m|Драг · 402 м
Драг · 804 м|Drag · 804 m|Драг · 804 м
Радар|Speed trap|Радар
Погоня|Chase|Таъқиб
Без лимита|Unlimited|Бе маҳдудият
Один круг|One lap|Як давр
Три соперника|Three rivals|Се рақиб
Очки за занос|Drift points|Холҳои дрифт
Короткий спринт|Short sprint|Спринти кӯтоҳ
Длинный спринт|Long sprint|Спринти дароз
Скорость на 1 км|Speed at 1 km|Суръат дар 1 км
Продержись 60 с|Survive 60 s|60 сония тоб овар`.split('\n')){
 const row=label.split('|');words[row[0]]=row
}

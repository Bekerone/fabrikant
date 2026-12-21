# Шрифты

Все шрифты встроены в `p/a.html` (блок `/*FONTS*/ … /*END FONTS*/`) как woff2 в base64. Игра не обращается к Google Fonts.
woff2 всего 44 КБ, в base64 61 КБ.

| Шрифт | Где | Источник | Лицензия |
|---|---|---|---|
| Fab Pixel | заголовки, кнопки, числа, значки ✓ ★ → | нарисован для этой игры: `tools/font/fabpixel.txt` | собственный |
| Alegreya Sans 500, 700 | обычный текст | `@fontsource/alegreya-sans` 5.3.1, © 2013 The Alegreya Sans Project Authors | SIL OFL 1.1 |
| Neucha 400 | страницы дневника | `@fontsource/neucha` 5.3.1, © 2005–2010 Jovanny Lemonad | SIL OFL 1.1 |

В текстах лицензий Alegreya Sans и Neucha зарезервированное имя шрифта (Reserved Font Name) не объявлено, подмножества можно распространять под теми же именами. По OFL вместе с игрой нужны строка об авторских правах и текст лицензии (`LICENSE` в npm-пакетах): добавьте их в архив релиза.

Почему не Pixelify Sans: в версии @fontsource нет букв «О» и «П», а цифры 2 и 5 почти неотличимы от S («£1234.50» читается как «£1834.S0»).

Fab Pixel: 10 пикселей на кегль, поэтому кегль должен быть кратен 10 (20px = 2 css-px на пиксель, 30px = 3).
У Alegreya Sans цифры заменены на прямые (lining) прямо в таблице символов.

Пересборка: `python3 tools/font/build_fonts.py <путь>/node_modules/@fontsource` (нужны fonttools и brotli).

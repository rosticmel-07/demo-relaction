# Промти для зображень «Плесо»

Готові файли кладіть у `public/img/gen/` з назвами нижче. Після цього я підставлю їх у сцену, виставлю точку «в'їзду» камери й координати точок на мапі.

Загальні вимоги до всіх кадрів: без людей, без тексту, логотипів і водяних знаків. Ширина від 2560 px для горизонтальних і від 1440 px для вертикальних.

## 1. Перший екран, вигляд знадвору — `hero-out.jpg` (16:9)

Камера під час прокрутки в'їжджає у вікно будиночка, тому вікно має стояти рівно по центру кадру.

```
Cinematic wide establishing shot, 16:9, of a small modern dark-timber cabin standing on the shore of a calm forest lake at dawn. The cabin is perfectly centered in the frame and faces the camera straight on. Its front wall is one large floor-to-ceiling panoramic window, glowing with warm amber light from inside; the window sits exactly in the center of the image, slightly below the middle. Tall dark pine forest behind and on both sides. Low morning mist drifting over the still water, soft golden first light touching the treetops on the left. The lower third of the frame is calm dark water with a blurred reflection of the glowing window. The upper third is quiet dark forest and pale sky with no bright details. Muted color palette: deep petrol blue-green shadows, cool grey mist, a single warm amber light source. Shot on a 35mm anamorphic lens, shallow haze, fine film grain, natural photorealistic look, no people, no boats, no text.
```

## 2. Той самий кадр для телефона — `hero-out-m.jpg` (9:16)

Найкраще зробити з кадру 1 через розширення полотна (outpaint) угору й униз, щоб будиночок лишився тим самим.

```
Extend this image vertically to a 9:16 portrait frame. Keep the cabin and its glowing panoramic window unchanged and centered horizontally, positioned slightly below the vertical middle. Add more misty pale sky and tall pine tops above, and more calm dark water with the window reflection below. Same light, same color palette, same film grain.
```

## 3. Перший екран, вигляд зсередини — `hero-in.jpg` (16:9)

Сюди камера «потрапляє» після в'їзду. Ліворуч лягає текст, тому ліва частина має бути темнішою і спокійною.

```
Cinematic interior shot, 16:9, from inside a small modern cabin looking straight out through one huge floor-to-ceiling panoramic window at a misty forest lake at dawn. The window fills the center and right of the frame; through it you see still water, low drifting mist and a dark pine shoreline in soft golden light. The left third of the frame is a dark warm timber wall in shadow with almost no detail. In the foreground on the right, the corner of a bed with rumpled linen and a wool blanket, a small wooden side table with a ceramic cup. Warm amber lamp glow inside, cool blue-grey light outside. Deep petrol and warm wood palette, 35mm lens, fine film grain, photorealistic, no people, no text.
```

Вертикальний варіант `hero-in-m.jpg` (9:16) так само через розширення полотна: вікно по центру, темна стіна внизу під текст.

## 4. Мапа території — `map.jpg` (16:10)

На ній я розставлю точки, що пульсують, підписи й наближення камери до обраного місця.

```
Hand-painted illustrated map, 16:10, viewed from above at a slight isometric angle, of a small lakeside cabin retreat in a pine forest at dusk. A curved shoreline runs across the frame: dark calm lake in the lower part, dense pine forest in the upper part. Along the shore, clearly separated from each other with forest between them, from left to right: a small dark A-frame cabin deep among the pines; a black modern cabin with a wooden deck and a round wooden hot tub; a timber house standing on stilts over the water with a rowing boat tied to it; a large two-storey timber lodge with a gazebo. Also: a long wooden pier reaching into the lake in the center, a small log sauna near the water, a round wooden hot tub under pines, a stone fire pit with benches on the shore, a few paddle boards and a kayak lying by the water, an entrance gate with a small reception hut and parking in the top left corner. Thin sandy footpaths connect everything. Every window glows warm amber. Gouache and coloured pencil texture, soft grain, muted palette of deep petrol blue water, dark pine greens and warm amber lights. Lots of calm empty water and forest between objects. No labels, no text, no compass, no people.
```

## 5. Розріз будиночка для сторінки будиночка — `cut-sosna.jpg` (4:3), за бажанням

Показує планування. Я додам точки на кімнатах: спальня, кухня, чан. Якщо сподобається, зробимо такі самі для решти трьох.

```
Isometric cutaway illustration, 4:3, of a small modern black timber cabin with the roof and front wall removed so the interior is visible like a dollhouse. Inside: an open living room with a wood stove and a sofa, a compact kitchen with wooden fronts, two separate bedrooms at opposite ends (one with a double bed, one with two single beds), a small bathroom. Outside: a wooden deck with a round wooden hot tub and two chairs, a few pine trees around. Warm amber interior light, dusk. Same gouache and coloured pencil texture and the same muted palette as the map: deep petrol, pine green, warm wood, amber. Plain flat deep petrol background (#0e252b), no text, no labels, no people.
```

## 6. Туман окремим шаром — `fog.png` (прозорий фон), за бажанням

Два шари туману пливтимуть над водою на першому екрані з різною швидкістю.

```
A wide horizontal band of soft white morning mist on a fully transparent background, PNG with alpha channel, 3:1. Wispy, uneven, denser at the bottom and dissolving to nothing at the top and at both sides. Seamlessly tileable left to right. No ground, no objects, no colour tint.
```

## Якщо є генератор відео

Із кадру 1 можна зробити петлю 6–8 секунд, і вона стане фоном першого екрана замість нерухомого фото. Файл `hero-out.mp4`, 1920×1080, без звуку.

```
Static locked-off camera. Mist slowly drifts from left to right over the water, the reflection of the window gently ripples, pine tops barely sway, the warm light in the window flickers very slightly like a fireplace. No camera movement, no zoom, seamless loop.
```

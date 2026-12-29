# Visuels de Showroom

Les 16 vues en studio et les huit profils sont des illustrations générées avec l’outil ImageGen intégré. Les détails de finition peuvent différer des véhicules vendus. Les fiches renvoient à une source pour vérifier les caractéristiques de chaque version.

Les fichiers WebP sont rangés dans [le dossier public](../apps/web/public/showroom). L’identifiant `id` correspond à celui du [catalogue](../packages/backend/convex/lib/cars.ts).

| Usage | Chemin dans le dossier public |
| --- | --- |
| Trois quarts avant | `cars/{id}.webp` |
| Trois quarts arrière | `cars/{id}-rear.webp` |
| Profil du sélecteur | `profiles/{id}.webp` |
| Emblème du constructeur | `brands/{badge}.webp` |

Les emblèmes proviennent de [Car Logos Dataset](https://github.com/filippofilip95/car-logos-dataset). Les images ont été recadrées et converties en WebP. Les marques et leurs emblèmes appartiennent à leurs titulaires respectifs.

## BMW M4 en 3D

Le showroom charge [le modèle GLB](../apps/web/public/showroom/models/m4.glb) dès la sélection de la M4, y compris depuis un lien direct. Le catalogue et la vue immersive partagent la même scène. La photo reste visible pendant le chargement. Les vues fixes prennent le relais en cas d’échec du téléchargement ou si WebGL est indisponible. Les autres véhicules conservent leurs vues fixes.

- [BMW M4 Competition M Package](https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b) de [𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™](https://sketchfab.com/TheRealSRT), sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Le fichier source provient de la [copie publiée par Cooper Codes](https://github.com/coopercodes/bmwGLB). La version du showroom est une illustration. Les accessoires, les teintes et la finition peuvent différer de la M4 de 2025.
- Adaptations avec glTF Transform 4.5.1, suppression des bandes et du grand aileron, mise à l’échelle et centrage, réglage des matériaux et des feux, compression Meshopt et textures WebP. La carrosserie utilise le matériau `Paint`. Le modèle mesure 4,8 m, avec l’avant vers +Z et les roues au sol à Y = 0.
- [Concrete Floor Worn 001](https://polyhaven.com/a/concrete_floor_worn_001) de Dimitrios Savva et Rico Cilliers, [CC0](https://polyhaven.com/license). Le sol et les murs utilisent la même [texture locale](../apps/web/public/showroom/models/concrete.jpg).

## Prompts ImageGen

### Scène de référence et Porsche de face

> Use case: ads-marketing. Create a cinematic automotive photograph for an ultra-premium racing showroom car selector. Widescreen 16:9 landscape, 2560 x 1440. Full bleed photograph ONLY. Absolutely no interface or text.
>
> Scene: A spectacular minimalist dark architectural automobile studio. Huge graphite gray, subtly curved brutalist concrete back wall with large monolithic panel seams, subtle fine concrete texture, atmospheric shadows. High above it, one enormous suspended thin glowing white elliptical ring light seen dramatically foreshortened from below, over the car, partly cropped by the top of the frame. Soft directional cool white pools of light wash subtly down the gray wall behind the car, darkest on the left. Smooth dark gray slightly polished concrete floor with tactile grain, subtle seams, exquisitely soft realistic tire contact shadows and blurred reflection of the car on the ground. A sophisticated clean high-budget car commercial. Neutral near-monochrome charcoal, slate gray and silver. Moody dark, with beautifully controlled bright highlights, NO color casts.
>
> Subject: ONE exact 2025 Porsche 911 GT3 (992.2 with standard raised factory swan neck rear wing), bright luminous metallic GT silver body, black front splitter and air intakes, charcoal dark gray center-lock multispoke wheels, striking yellow brake calipers, precise Porsche hood crest, black window trim, dark tinted glass. The round Porsche headlights with subtle four point white DRLs. Flawless glossy detailed paint, bright white softbox highlights flowing over the hood, shoulders, roofline. Super crisp realistic detail. No license plate. Stock road car with no decals.
>
> Composition is essential: a low photography viewpoint at wheel hub height, natural perspective 55 mm lens. FRONT THREE QUARTER looking at the front AND side with nose pointing towards LEFT and slightly towards viewer, rear wing at right. A very confident, wide low stance. The ENTIRE car is fully in frame, located RIGHT OF CENTER in the MIDDLE of the frame vertically. The nose begins about 32% across the image, the back ends at 95%. Roof at 26% from top and the tires on the ground at 68% from top. Leave the leftmost third empty shadowy studio and the bottom quarter completely empty dark foreground floor, for layout added separately. Emphasize meticulously realistic photography like a professional automotive campaign. No people, no other objects, no typography, no graphics, no signage, no watermarks, no additional lights or neon, no excessive glow or lens flares.

### Autres modèles de face

Utiliser la scène de référence comme image d’entrée et remplacer `{modèle}` par la description associée à chaque identifiant.

> Use case: precise-object-edit. Edit the attached automotive studio photo, which is the base reference image. Change ONLY the car. Replace the Porsche with an exact stock {modèle}. The NEW car must be seen from the same low front three-quarter angle, facing to the LEFT with its grille quite visible as well as the entire near side, centered at x=63% and using 61% of the image width. Keep the nose from crossing the 31% from left mark, leave about 6% space to the right of the rear bumper. Match scale to fit fully inside. Match the gorgeous lighting, crisp detail and stunningly photorealistic reflections, tinted glass, soft contact shadows and blurred reflection of the car on the ground. No license plate. No text overlays, no UI. The studio architecture, concrete walls, pools of light, ceiling ring light, floor, negative space around the car especially the dark left third, composition, camera position and widescreen 16:9 aspect must all be identical to the input image. Output full bleed widescreen photograph, high resolution.

### Vue arrière

Utiliser la vue avant du véhicule concerné comme image d’entrée.

> Use case: precise-object-edit. Make a SECOND photograph of the exact same car in the exact same studio (input image is the target to be edited) from a new angle. ONLY change: ROTATE THE CAR so we can see a REAR THREE-QUARTER view with the REAR of the vehicle closest to us on the RIGHT of the image, the nose still points to the LEFT into the background. See the side and BACK with its factory taillights dimly illuminated red. Accurate rear detailing of this {modèle}. Matching factory badging. Smooth black blank rear plate. The rear bumper ends at 94% of the image width, the front bumper begins at 31%. Maintain the full car, centered at x=63% of canvas, similar size and identical formation. Keep the environment perfectly unchanged, same floor, lights, ceiling ring, composition, distance, camera, architectural details, backdrop lighting and empty space, same wide landscape 16:9 format. Ultra high end realistic automotive photograph. No people, no graphics or UI.

### Descriptions à insérer

- `gt3` — 2025 Porsche 911 GT3 992.2 in GT Silver metallic with the exact swan-neck rear wing, black wheels and yellow brake calipers
- `m4` — 2025 BMW M4 Competition M xDrive coupé G82 LCI in a glossy rich emerald Isle of Man Green Metallic finish with carbon black roof, black wheels and new BMW LED daytime running lights, large black vertical kidney grilles and no rear wing
- `rs6` — 2025 Audi RS 6 Avant performance, a long low performance station wagon in brilliant glossy Tango Red, dark honeycomb grille and black trim, anthracite gray sports wheels and bright subtle white DRLs. Show the correct long estate wagon roofline, black roof rails and NO big sports wing
- `a110` — 2025 Alpine A110 GTS, the compact low mid-engine French sports coupé. Rich saturated glossy metallic Alpine Blue, authentic A110 four round headlights, black roof and dark wheels, very small lip spoiler only and NO large rear wing
- `gt63` — 2025 Mercedes-AMG GT 63 4MATIC+ second generation C192, the long sleek 2 door sports coupe in luminous pearl white paint, black roof, dark wheels, signature Panamericana vertical grille and no fixed rear wing
- `mustang` — 2025 Ford Mustang GT Fastback S650 with 5.0 V8 engine, very vivid glossy metallic orange paint, dark gray wheels, black grille with small centered silver galloping pony, no stripes, thin rear lip spoiler
- `r5` — 2025 Renault 5 E-Tech Techno. The new small RETRO-styled electric 5 door hatchback with an upright profile in sunny Pop Yellow with black roof, black and silver wheels, black grille strip with chrome Renault diamond and tiny LED lights. No rear wing
- `3008` — 2025 Peugeot 3008 GT Hybrid third generation P64 in deep glossy Obsession Blue teal metallic with a black roof, coupe-like fastback SUV, authentic Peugeot grille with lion shield and three very slender vertical claw LED DRLs on either side of the front bumper, striking diamond cut wheels. No rear wing

### Planche des profils

Générer sur fond transparent, puis extraire les huit profils dans l’ordre des lignes, de gauche à droite.

> Use case: product-mockup. Make one transparent PNG sprite sheet of EIGHT distinct expertly photographed real automotive side elevation cutouts (for a vehicle selector). EXACTLY TWO EQUAL COLUMNS and FOUR EQUAL ROWS on a square transparent canvas, 2048 x 2048. All FULL cars must be strictly 90-degree SIDE PROFILE (show only ONE SIDE, no front or grille). All are facing LEFT. Camera at door height, long telephoto lens. Each of the eight cars is isolated on a completely transparent background with no floor, no reflection or text. All cars the same length across, all fit in their cells without clipping, car length 86% of cell width. Cars centered vertically AND horizontally in their individual cells, even spacing like a perfect grid. Professional studio lighting with strong soft white highlights so the glossy colorful paint is visible on the dark UI these will be used in. Realistic dark wheels with readable detail, tinted dark glass.
>
> First row left: bright silver metallic Porsche 911 GT3 992.2 with large swan neck rear wing, yellow calipers.
>
> First row right: dark emerald green metallic BMW M4 Competition 2025 G82 COUPE carbon black roof.
>
> Second row left: vivid bright red 2025 Audi RS6 Avant C8 performance station wagon, dark wheels.
>
> Second row right: vivid bright Alpine blue 2025 Alpine A110 GTS two seat sports coupe.
>
> Third row left: pearl white 2025 Mercedes-AMG GT 63 C192 2 door sports coupe.
>
> Third row right: vivid orange 2025 Ford Mustang GT Fastback S650 muscle car.
>
> Fourth row left: bright sunny yellow Renault 5 E-Tech 2025 electric 5 door small hatchback with black roof.
>
> Fourth row right: deep teal metallic blue 2025 Peugeot 3008 P64 coupe-like crossover SUV with black roof.
>
> Absolutely no words, no captions, no gridlines, no extra elements, no ground, no backgrounds, no margins around sheet. 8 cars, two per row.

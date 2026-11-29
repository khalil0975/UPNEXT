# UPNEXT — ECOROAD EC10

Een minimalistische, installeerbare 3D-showroom voor de Ecoroad EC10.

## Wat je ziet
- Eén product, zonder extra wishlist-informatie of drukke kaarten.
- Een interactieve 3D-reconstructie van een zwarte elektrische step.
- Sleep met je vinger of muis om rond de step te draaien.
- Scroll/pinch om in en uit te zoomen.
- Automatische, subtiele rotatie; tik/sleep om zelf te bedienen.
- Installeerbaar als PWA op Android via Chrome.

## Publiceren via GitHub Pages
1. Maak een GitHub-repository, bijvoorbeeld `upnext`.
2. Upload **de inhoud van deze map** naar de root van de repository (dus `index.html` moet direct in de root staan).
3. Open **Settings → Pages**.
4. Kies **Deploy from a branch**, branch `main`, folder `/ (root)` en Save.
5. Open de gepubliceerde HTTPS-link in Chrome op Android.
6. Kies **Install app** in UPNEXT of Chrome-menu → **Install app / Add to Home screen**.

## 3D-notitie
De step is een handgemaakte, gestileerde 3D-reconstructie op basis van de zichtbare EC10-vorm en gepubliceerde productafmetingen. Het is geen officieel ECOROAD CAD/GLB-model, dus kleine details kunnen afwijken. De 3D-engine (Three.js) wordt vanaf jsDelivr geladen; een internetverbinding is nodig om de 3D-weergave te starten.

# Deutsche Version online stellen (Texte 1:1 aus dem OneNote-PDF)

## Ziel
Die Website bekommt wieder eine deutsche Fassung unter eigenen Adressen (z. B. `/de`, `/de/wer-wir-sind` bleibt technisch `/de/who-we-are`). Design, Bilder und Aufbau bleiben identisch zur englischen Version – nur die Texte werden durch die finalen Formulierungen aus dem PDF ersetzt. Oben in der Navigation gibt es wieder einen Sprachumschalter EN / DE, der jeweils auf dieselbe Seite in der anderen Sprache springt.

Bereits erledigt und bleibt so: Spendenbalken 355.000 € von 800.000 € (das PDF nennt noch 332.000 € – wird nicht übernommen) und Edith Trenker im Vorstand.

## Umfang je Seite (laut PDF)
1. **Startseite**: Slider-Texte („Wie weit würdest du gehen…“, „… so weit wie möglich“, „…und darüber hinaus“), Überschrift „Eine personalisierte Medizin für Simon“, „Unsere Geschichte“, Abschnitt zu Simons ASO-Therapie mit Button „Weitere Informationen“, Spendentext und Buttons „Spenden“ / „GoFundMe Kampagne“, „Aktuelles aus der MCOPS12 Gemeinschaft“, „Zusammen sind wir stärker / Unsere Partner“.
2. **Kopf- und Fußzeile**: Menüpunkte (Über uns, Wer wir sind, Was ist MCOPS12?, Erfolge, Das Netzwerk, Geförderte Forschungsprogramme, Simons ASO-Therapie, Familien, Neu diagnostiziert, Teilnahme an der Natural History Study, Unsere Kinder, Fachkreise, Forschung, Natural History Study, Personalisierte ASO-Therapie, Spenden), Kontakt, ZVR-Zahl, „Folgt uns auf Social Media“.
3. **Wer wir sind**: Einleitung, Vorstand, Volontärinnen, Wissenschaftlicher Beirat inkl. aller Kurzbiografien.
4. **Was ist MCOPS12?** inkl. Referenzen.
5. **Das Netzwerk**, **Geförderte Forschungsprogramme** (alle Programme, Links, Querverweise).
6. **Simons ASO-Therapie** inkl. Partnerkärtchen (Rare Labs, Undisclosed pharmaceutical company, Hongene) und Workflow-Abbildung laut den im PDF markierten Änderungen.
7. **Neu diagnostiziert**, **Teilnahme an der Natural History Study** (inkl. „Interesse?“-Block), **Unsere Kinder** – hier wird laut PDF nur Simons Geschichte übersetzt, die übrigen Kinderprofile bleiben Englisch.
8. **Forschung** – die „Kärtchen“-Grafik bleibt Englisch.
9. **Natural History Study** – Download-Titel der beiden PDFs bleiben unverändert.
10. **Personalisierte ASO-Therapie** – Abbildung 1 bleibt Englisch; Abbildung 2 und Partnerkärtchen identisch zu „Simons ASO-Therapie“.
11. **Spenden** (inkl. Hinweis zur steuerlichen Absetzbarkeit) und **Impressum** (inkl. Vereinszweck).

Vorgehen: Abschnitt für Abschnitt den bestehenden deutschen Text mit dem PDF vergleichen und wortgetreu ersetzen. Gen-Schreibweise nach der Nomenklatur-Tabelle im PDF (Gen kursiv, Protein nicht kursiv). Hyperlinks wie in der englischen Version als verlinkter Text (z. B. „Lauffer et al. 2024“).

## Nicht im PDF enthalten – bleibt beim bestehenden deutschen Text
Datenschutzerklärung, „Unsere Geschichte“-Unterseite, Wissenschaftsunterseiten (RARB-Gen, MCOPS12-Erkrankung, einfache Sprache, Drug Repurposing), Schwestervereine und die Inhalte der News-Beiträge. Diese werden nur auf offensichtliche Lücken (englische Reste) geprüft und nach Abschluss aufgelistet.

## Suchmaschinen (Workspace-Vorgaben)
- Eigener deutscher Titel und eigene Beschreibung je Seite (bereits größtenteils vorhanden, wo nötig an die neuen Überschriften angepasst).
- Canonical je Sprachvariante, `og:locale` `de_AT` bzw. `en_US`.
- `hreflang` für `en`, `de` und `x-default` wechselseitig auf jeder Seite.
- Sitemap um alle deutschen Adressen ergänzen, `lastmod` aktualisieren.
- Hinweis bleibt bestehen: Die Website ist eine reine Browser-App, Meta-Angaben stehen erst nach dem Laden im Seiteninhalt.

## Prüfung
Startseite, ein Untermenü pro Bereich und der Sprachumschalter werden in der Vorschau auf Deutsch und Englisch durchgeklickt; Mobilansicht 360 px auf Überlauf geprüft.

## Technische Details
- `src/App.tsx`: zweiten Routenblock `<Route path="/de" element={<Layout lang="de" />}>{pages("de")}</Route>` wieder ergänzen.
- `src/components/site/Navbar.tsx`: Sprachumschalter (Pfad mit/ohne `/de`-Präfix) wiederherstellen, Version aus Git-Historie als Vorlage.
- Texte: `src/content/site.ts` (`t.de`, Home-Inhalte), `src/pages/*.tsx` (`de ? … : …`-Zweige), `src/content/kidsProfiles.ts` (nur Simon), `src/components/site/AsoWorkflowFigure.tsx`, `Footer.tsx`, `StickyDonate.tsx`, `DonationConfirmationForm.tsx`.
- `src/components/site/RouteSeo.tsx`: hreflang-Links und `og:locale` ergänzen, deutsche Meta prüfen.
- `public/sitemap.xml`: `/de/...`-Einträge ergänzen.
- Interne Links in deutschen Texten nutzen das `/de`-Präfix.

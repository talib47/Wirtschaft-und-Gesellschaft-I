/* Stoff für die PDFs (tools/pdf.py). Steht nicht in der App, damit sie klein bleibt.
   PAUK[Sitzung] = Gruppen [Titel, [Zeile, …]]. Zeile = {c: Stichwort, a: Antwort, t: Muster, h: Merkhilfe}. Muster wie in BiWi II src/pauk.js:
   ohne t = Satzstück, seq = Reihenfolge, set = Bestandteile nebeneinander (2 bis 4), tab = Zuordnung, list = Aufzählung, dir = Richtung ↑ ↓, pair = Gegensatz.
   Jeder Paukzettel muss auf eine Seite passen, tools/pdf.py bricht sonst ab. */
const PAUK={};
PAUK[1]=[
 ["Grundbegriffe",[
  {c:"Struktur, [[Glatzer]]", a:"Einheiten **nicht zufällig** angeordnet, Muster"},
  {c:"Sozialstruktur", a:"Muster im Verhalten, sichtbares Ergebnis **sozialer Regeln**"},
  {c:"Goldene Regel", a:"nie mit **Einzelfällen** argumentieren", h:"Helmut Schmidt rauchte und wurde 96."},
  {c:"Soziale Regeln", t:"list", a:["von Menschen gemacht","dauerhaft, durchsetzbar","begrenzte Reichweite","wandelbar","hängen von Macht ab"]}]],
 ["Drei Faktoren",[
  {c:"Was prägt Handeln?", t:"set", a:["Restriktionen|was darf ich?","Ressourcen|was habe ich?","Lebensverlauf|was war vorher?"]},
  {c:"Lebensverlauf, 3 Wechselwirkungen", t:"tab", a:["Lebensbereiche|Beruf und Familie","vorher, nachher|Arbeitslosigkeit → Angst um den Job","andere Menschen|„linked lives“"]},
  {c:"Sozialordnung, 2 Ziele", t:"set", a:["Effizienz|nichts verschwenden","Gerechtigkeit|gerecht verteilen"]}]],
 ["Ursprung",[
  {c:"Stände", a:"Status durch **Herkunft**, rechtlich abgesichert"},
  {c:"Modernisierung", t:"seq", a:["Agrargesellschaft|vormodern","Industriegesellschaft|modern, ab 19. Jh.","Dienstleistung (?)|postmodern"]}]],
 ["Modelle",[
  {c:"[[Marx]]", a:"**eine** Dimension: Produktionsmittel → Bourgeoisie, Proletariat"},
  {c:"[[Weber]]", t:"set", a:["Klasse|Kapital, Wissen","Stand|Prestige","Partei|Interessen"]},
  {c:"Schichtmodelle", t:"tab", a:["Bolte|Zwiebel, 1960er|dicker Bauch in der Mitte","Dahrendorf|Haus, 1960er|Arbeiter am größten","Geißler|Haus, 2000|Dienstleistung wächst"]},
  {c:"Grenze der Modelle", a:"nur vertikal; danach Lebenslage, Lebensstil, Milieu"}]],
 ["Nicht verwechseln",[
  {c:"vertikal ↔ horizontal", t:"pair", a:["Beruf, Qualifikation","Geschlecht, Alter, Region"]},
  {c:"traditionell ↔ neu", t:"pair", a:["Großgruppen","Einzelne und ihre Merkmale"]},
  {c:"sociologicus<br>↔ oeconomicus", t:"pair", a:["Rollen, „Rädchen“","rational, „Schmied“"]}]]
];
PAUK[2]=[
 ["Menschenbilder",[
  {c:"Homo oeconomicus", a:"vollkommen rational, will **eigenen Nutzen** maximieren"},
  {c:"Homo sociologicus", a:"erfüllt **Rollenerwartungen**, handelt nie autark"},
  {c:"Homo socio-oeconomicus, 5 Annahmen", t:"list", a:["hat Ressourcen","hat Restriktionen","folgt Erwartungen","bewertet Chancen, Risiken","will Nutzen maximieren"]}]],
 ["Rationalität",[
  {c:"Method. Individualismus, [[Popper]]", a:"Soziales immer aus Handlungen **Einzelner** erklären"},
  {c:"Subjektive Rationalität", a:"eingeschränkt: Unsicherheit, Irrtum möglich"},
  {c:"Frameselektion", t:"seq", a:["Situation deuten|passenden Rahmen wählen","Reflex|ohne Nachdenken handeln","oder Reflexion|abwägen, dann handeln"]},
  {c:"Rational Choice", a:"erklärt allein **noch nichts**, nur Partialtheorien"}]],
 ["Erklären",[
  {c:"Modell ↔ Theorie", t:"pair", a:["vereinfacht (Flugzeugmodell)","erklärt warum (Aerodynamik)"]},
  {c:"[[Coleman]], Badewanne", t:"seq", a:["Makro → Mikro|Situation wirkt auf Akteure","Mikro|Akteure handeln","Mikro → Makro|Handlungen summieren sich"], h:"Frauenerwerb 50 % → 60 %"},
  {c:"3 Ressourcen", t:"set", a:["Ökonomisch|Geld","Human|Wissen","Sozial|Beziehungen"]}]],
 ["Ungleichheit",[
  {c:"[[Hobbes]], 1651", a:"ohne Staat **Krieg aller gegen alle**"},
  {c:"[[Rousseau]], 1762", a:"Vertrag macht Ungleiche **durch Recht gleich**"},
  {c:"Chancengleichheit, 3 Formen", t:"set", a:["Zugang|kostenlose Schule","Erfolg|gleiche Bewertung","Verwertung|Arbeitsmarkt"]}]],
 ["Nicht verwechseln",[
  {c:"oeconomicus<br>↔ sociologicus", t:"pair", a:["„asozial“, überall gleich","„sozial“, Rollenträger"]},
  {c:"Erwartung ↔ Wissen", t:"pair", a:["daran richtet man sich aus","hat man über die Zukunft nicht"]},
  {c:"Hobbes ↔ Rousseau", t:"pair", a:["Zwang schafft Sicherheit","Vertrag schafft Gleichheit"]}]]
];
PAUK[3]=[
 ["Wirtschaften",[
  {c:"Grundproblem", a:"Bedürfnisse unbegrenzt, Güter **knapp**"},
  {c:"3 Grundfragen", t:"set", a:["Was?","Wie?","Für wen?"]},
  {c:"Markt antwortet", t:"set", a:["Konsumenten|entscheiden, was","Wettbewerb|effizient","Markterfolg|nach Leistung"]},
  {c:"Planwirtschaft scheitert, 4 Gründe", t:"list", a:["hohe Verwaltungskosten","keine Innovationsanreize","weniger Freiheit","Ungleichheit bleibt"]}]],
 ["Kapitalismus",[
  {c:"[[Kocka]], 3 Merkmale", t:"set", a:["Eigentum|dezentral","Märkte|Preise, Ware","Kapital|investieren"]},
  {c:"[[Esping-Andersen]], 3 Typen", t:"tab", a:["liberal|Leistung, Individuum, Freiheit|USA, UK","konservativ|Leistung, Familie, Sicherheit|D, F","sozialdemokr.|Bedarf, Staat, Gleichheit|SWE, DK"], h:"dazu: mediterran, Transformation"},
  {c:"Fazit", a:"es gibt nicht **den** Kapitalismus, er ist gestaltbar"}]],
 ["Güter",[
  {c:"Externer Effekt", a:"Wirkung auf andere **ohne Bezahlung**"},
  {c:"4 Güterarten", t:"tab", a:["privat|Rivalität, Ausschluss|Pizza","Club|nur Ausschluss|Fußballspiel","kollektiv|nur Rivalität|Fische im Meer","öffentlich|keins von beiden|Deich"]},
  {c:"Gegenmittel, 4", t:"list", a:["Appelle, Information","staatlich bereitstellen","Gebote, Verbote","Steuern, Subventionen"]}]],
 ["Sozialpolitik",[
  {c:"2 Ziele, [[Lampert]]", t:"set", a:["verbessern|Lage der Schwachen","verhindern|dass Schwäche entsteht"]},
  {c:"Oberstes Ziel", a:"**Gerechtigkeit**, Effizienz hilft dabei"}]],
 ["Nicht verwechseln",[
  {c:"meritorisch<br>↔ de-meritorisch", t:"pair", a:["zu wenig genutzt: Bildung","zu viel genutzt"]},
  {c:"Rivalität ↔ Ausschluss", t:"pair", a:["nimmt es anderen etwas weg?","kann man jemanden fernhalten?"]},
  {c:"Kollektiv- ↔ Clubgut", t:"pair", a:["alle dürfen, wird knapp","nur wer zahlt, reicht für alle"]}]]
];
PAUK[4]=[
 ["Prinzipien",[
  {c:"Warum kein freier Markt?", a:"Risiko **nicht kalkulierbar**, Ärmere müssten am meisten zahlen"},
  {c:"3 Prinzipien", t:"tab", a:["Versicherung|Beiträge|Rente, Krankenkasse","Versorgung|Steuern, ohne Prüfung|Kindergeld","Fürsorge|Steuern, Bedarfsprüfung|BAföG, Wohngeld"]}]],
 ["Fünf Zweige",[
  {c:"Einführung", t:"seq", a:["Kranken|1883","Unfall|1884","Rente|1889","Arbeitslosen|1927","Pflege|1995"], h:"K-U-R-A-P"},
  {c:"Finanzierung", a:"alle fünf im **Umlageverfahren**"}]],
 ["Merkmale",[
  {c:"Wer zahlt?", a:"halb Arbeitgeber, halb Arbeitnehmer; **Unfall: nur Arbeitgeber**"},
  {c:"Leistung nach", t:"tab", a:["Äquivalenz|Rente, Arbeitslosen|wie eingezahlt","Bedarf|Kranken, Unfall|was nötig ist","Budget|Pflege|gedeckelt"]},
  {c:"Rente", a:"**dynamisch** (folgt Löhnen), bis 2029 Anhebung auf 67"},
  {c:"Kranken", a:"rund **90 %** gesetzlich, meist Sachleistungen"},
  {c:"Pflege", a:"5 Pflegegrade, hohe Selbstbeteiligung"},
  {c:"Unfall", a:"Berufsgenossenschaften, Beitrag nach Gefahrenklasse"}]],
 ["Trends",[
  {c:"Richtung", t:"dir", a:["↑ GKV-Ausgaben am BIP","↑ Eigenanteil im Heim","↑ Renteneintritt seit 2000ern","↓ Rentenniveau"]},
  {c:"Arbeitslosigkeit", a:"Höhepunkt um **2005**; Kurzarbeit: April 2020"}]],
 ["Nicht verwechseln",[
  {c:"ALG I ↔ Grundsicherung", t:"pair", a:["Beiträge, 60 bis 67 % vom Netto","Steuern, pauschal, Prüfung"]},
  {c:"Umlage ↔ Kapitaldeckung", t:"pair", a:["heute zahlen für heute","für sich selbst ansparen"]},
  {c:"Versorgung ↔ Fürsorge", t:"pair", a:["Anspruch für alle der Gruppe","nur wer bedürftig ist"]}]]
];
PAUK[5]=[
 ["Verbände",[
  {c:"Gewerkschaft", t:"set", a:["Arbeitnehmer","Streik|Druckmittel","DGB|Dach"]},
  {c:"Arbeitgeberverband", t:"set", a:["Unternehmen","Aussperrung|Druckmittel","BDA|Dach"]},
  {c:"Organisationsgrad", a:"**sinkt** seit Jahrzehnten; Skandinavien viel höher"}]],
 ["Tarif",[
  {c:"Tarifautonomie", a:"**Art. 9 Abs. 3 GG**, Staat setzt nur Mindeststandards"},
  {c:"4 Ebenen", t:"tab", a:["Flächentarif|Gewerkschaft, Verband","Haustarif|Gewerkschaft, ein Betrieb","Vereinbarung|Betriebsrat, Betrieb","individuell|Arbeitnehmer, Betrieb"]},
  {c:"3 Abweichungen", t:"set", a:["Günstigkeit|nur besser","Öffnung|im Betrieb","Haustarif|einzeln"]},
  {c:"3 Vorteile", t:"set", a:["planbar|weniger Streik","billiger|zu verhandeln","keine|Lohnkonkurrenz"]},
  {c:"Nachteile", a:"kein Lohnwettbewerb, **Insider-Outsider-Problem**"}]],
 ["Im Betrieb",[
  {c:"Betriebsrat, 3 Rechte", t:"set", a:["Information","Mitwirkung","Mitbestimmung"]},
  {c:"3 Kündigungsgründe", t:"set", a:["Person|arbeitsunfähig","Verhalten|Verweigerung","Betrieb|Abteilung zu"]},
  {c:"Sozialauswahl, 3", t:"set", a:["Alter","Dauer|im Betrieb","Unterhalt|Pflichten"]}]],
 ["Lohnkosten",[
  {c:"Lohnstückkosten", a:"**Arbeitskosten / Output**: teuer je Stunde, billig je Auto"},
  {c:"Modell Deutschland", a:"wenig Streik, Einigung im Konsens, Arbeitskosten hoch"}]],
 ["Nicht verwechseln",[
  {c:"Betriebsrat ↔ GKS", t:"pair", a:["mehr als 5 Beschäftigte","mehr als 10 Beschäftigte"]},
  {c:"Tarifvertrag<br>↔ Betriebsvereinbarung", t:"pair", a:["Gewerkschaft","Betriebsrat"]},
  {c:"Brutto- ↔ Nettolohn", t:"pair", a:["mit Steuer und Beiträgen","kommt aufs Konto"]}]]
];
PAUK[6]=[
 ["Demographie",[
  {c:"3 Kernprozesse", t:"set", a:["Fertilität|Geburten","Mortalität|Sterbefälle","Migration|Wanderung"]},
  {c:"Grundformel", a:"**neu = alt + (G − S) + (ZZ − FZ)**", h:"Geburten, Sterbefälle, Zuzüge, Fortzüge"}]],
 ["Familie",[
  {c:"4 Funktionen", t:"tab", a:["Reproduktion|Nachwuchs, Werte weitergeben","Versicherung|gegenseitig absichern","Konsum|Wohnung teilen, sparen","Produktion|Arbeitsteilung lohnt sich"]},
  {c:"„Kleine Fabrik“", a:"Haushalt produziert, **Make-or-Buy**-Entscheidung"},
  {c:"Partnersuche, 2 Probleme", t:"set", a:["intransparent|passt er?","Suchkosten|Zeit ist Geld"]},
  {c:"Teufelskreis, [[Ott]]", t:"seq", a:["Hausarbeit|darauf spezialisiert","weniger Bildung|lohnt scheinbar nicht","schlechtere Jobs|also wieder Hausarbeit"]}]],
 ["Kinder",[
  {c:"Nutzen", a:"Altersvorsorge, Freude, Gefühl, Ansehen, Arterhaltung"},
  {c:"2 Kostenarten", t:"set", a:["Lebenshaltung|Essen, Kleidung","Opportunität|entgangener Lohn"]},
  {c:"Entscheidung", a:"langfristig, unsicher, braucht **stabile Bedingungen**"}]],
 ["Trends",[
  {c:"Richtung", t:"dir", a:["↑ Alter beim ersten Kind","↑ Alleinstehende","↑ Paare ohne Trauschein","↑ Kinderlosigkeit","↓ Eheschließungen"]},
  {c:"Kinderlos am häufigsten", a:"**Akademikerinnen** im Westen"},
  {c:"Geburtenziffer", a:"unter 2,1; Pillenknick, Osten-Einbruch nach 1990"}]],
 ["Nicht verwechseln",[
  {c:"Haushalt ↔ Familie", t:"pair", a:["wohnen, wirtschaften","Abstammung oder Heirat"]},
  {c:"natürlich ↔ Wanderung", t:"pair", a:["Geburten minus Sterbefälle","Zuzüge minus Fortzüge"]},
  {c:"Finden ↔ Stabilität", t:"pair", a:["räumliche Gelegenheiten","Trennungsregeln, Tod"]}]]
];
PAUK[7]=[
 ["Begriffe",[
  {c:"Gesundheit, [[WHO]]", a:"körperlich, geistig **und sozial** wohl, nicht nur nicht krank"},
  {c:"Wandel der Ursachen", t:"dir", a:["↑ degenerative Krankheiten|Krebs, Herzinfarkt","↓ Epidemien, Infektionen|Pest, Cholera"]}]],
 ["Einflüsse",[
  {c:"4 Faktoren", t:"set", a:["Gene","Ressourcen","Restriktionen","Lebensverlauf"]},
  {c:"3 Ressourcen", t:"tab", a:["ökonomisch|Ernährung, Wohnung","human|Wissen über Vorsorge","sozial|Hilfe, Tipps"]},
  {c:"4 Restriktionen", t:"set", a:["sozial|Arbeit","physisch|Wohnung","rechtlich|Schutz","Infrastruktur|Ärzte"]},
  {c:"Lebensverlauf", t:"seq", a:["vor der Geburt|Rauchen der Mutter","Kindheit|Ernährung","früheres Verhalten|Rauchen","Dauer|chronischer Stress"]},
  {c:"Kausalität", a:"**wechselseitig**: arm macht krank, krank macht arm"}]],
 ["Ungleichheit",[
  {c:"Länger leben, 5 Gründe", t:"list", a:["Hygiene","Wohlstand","Medizin","Bildung, Prävention","Arbeitsschutz"]},
  {c:"Wer lebt länger?", t:"set", a:["Frauen|als Männer","Reiche|als Arme"]},
  {c:"Niedrige Bildung", a:"mehr Rauchen, weniger Sport, schlechtere Gesundheit"}]],
 ["Alterung",[
  {c:"Trend bis 2060", t:"dir", a:["↑ Altenquotient","↓ Jugendquotient"]},
  {c:"Fazit", a:"Alterung führt **nicht zwangsläufig** zu mehr Krankheit"}]],
 ["Nicht verwechseln",[
  {c:"Mortalität ↔ Morbidität", t:"pair", a:["Sterblichkeit","Erkrankungshäufigkeit"], h:"Morbus heißt Krankheit"},
  {c:"Expansion<br>↔ Kompression", t:"pair", a:["mehr Jahre in Krankheit","krank nur kurz am Ende"]}]]
];
PAUK[8]=[
 ["Wanderung",[
  {c:"Definition", a:"Lebensmittelpunkt **dauerhaft** verlegen"},
  {c:"3 Ressourcen", t:"set", a:["ökonomisch|Umzugskosten","human|Wissen über Ziele","sozial|Kettenmigration"]},
  {c:"4 Restriktionen", t:"set", a:["sozial|Familie","physisch|Entfernung","rechtlich|Gesetze","Infrastruktur|Transport"]},
  {c:"Migrationsprozess", t:"seq", a:["entscheiden|bleiben oder auswandern","neu entscheiden|bleiben, zurück oder weiter"]}]],
 ["Folgen",[
  {c:"3 „brains“", t:"tab", a:["drain|Herkunft verliert Fachkräfte","gain|Ziel gewinnt Fachkräfte","circulation|beide können gewinnen"]},
  {c:"Vorteil für Herkunft", a:"Entlastung, **Rücküberweisungen**"},
  {c:"2 Mythen, [[Oltmer]]", t:"set", a:["„nur modern“|gab es immer","„nur hin“|oft auch zurück"]}]],
 ["Deutschland",[
  {c:"Trends", t:"tab", a:["Binnenwanderung|langfristig konstant","Ein-, Auswanderung|schwankt stark, Überschuss","Ost und West|heute fast ausgeglichen","Umzüge|am häufigsten Mitte 20"]},
  {c:"Auswanderer", a:"Deutsche: Schweiz, Österreich; oft **hochgebildet**"}]],
 ["Integration",[
  {c:"[[Esser]], 4 Dimensionen", t:"tab", a:["Kulturation|Sprache lernen","Platzierung|Arbeit, Rechte","Interaktion|Freunde, Ehen","Identifikation|Wir-Gefühl"]},
  {c:"[[Kaas/Manger]]", a:"gleiche Bewerbung, türkischer Name: **weniger Antworten**"},
  {c:"Voraussetzung", a:"Bereitschaft **beider** Seiten und Gelegenheit"}]],
 ["Nicht verwechseln",[
  {c:"Push ↔ Pull", t:"pair", a:["drückt weg: Krieg, Not","zieht an: Jobs, Familie"]},
  {c:"Binnen- ↔ Außen-", t:"pair", a:["innerhalb der Grenze","über die Grenze"]},
  {c:"Platzierung<br>↔ Interaktion", t:"pair", a:["Position in der Gesellschaft","Kontakte zu anderen"]}]]
];
PAUK[9]=[
 ["Wissen",[
  {c:"3 Bestandteile", t:"set", a:["Fakten","Fertigkeiten","soziale Regeln"]},
  {c:"3 Wege", t:"set", a:["angeboren","erworben|Erfahrung","vermittelt|Erziehung"]},
  {c:"3 Kosten", t:"set", a:["direkt|Gebühren","indirekt|Fahrt","Opportunität|Lohn"]},
  {c:"Investition", a:"heute verzichten, später mehr; Ziel ist das **Optimum**"},
  {c:"2 Gefahren", t:"set", a:["Fehlinvestition|das Falsche","Über-, Unter-|zu viel, zu wenig"]}]],
 ["Entscheidung",[
  {c:"Eltern wollen", t:"tab", a:["Statuserhalt|wer oben ist, investiert mehr","Verbesserung|unten ist der Weg weiter, teurer"]},
  {c:"Institutionelle Diskriminierung", a:"Vorurteile bei der **Bewertung** in der Schule"}]],
 ["System",[
  {c:"4 Funktionen", t:"tab", a:["Qualifizierung|ausbilden","Zertifizierung|Abschluss geben","Selektion|verteilen, platzieren","Legitimation|Ungleichheit rechtfertigen"]},
  {c:"Aufgabe", a:"Ungleichheit **erzeugen**, aber mit Chancengleichheit"}]],
 ["Expansion",[
  {c:"Ab Ende 1950er", t:"set", a:["Reform|Inhalte","Ausbau|mehr Plätze","Lehrkräfte|mehr"]},
  {c:"3 Auslöser", t:"tab", a:["ökonomisch|Wissen, Arbeitskräfte fehlen","politisch|Sputnik-Schock, Demokratie","ethisch|Bildung als Grundrecht"]},
  {c:"Ergebnis", t:"dir", a:["↑ Gymnasium, Studium","↑ IQ (Flynn-Effekt)","↓ Hauptschule"]}]],
 ["Nicht verwechseln",[
  {c:"primär ↔ sekundär", t:"pair", a:["Ressourcen → Leistung","Abwägung → Entscheidung"], h:"Herkunftseffekte"},
  {c:"formell ↔ informell", t:"pair", a:["Zeugnis","Teamfähigkeit"]},
  {c:"berufs- ↔ betriebs-<br>spezifisch", t:"pair", a:["Maurerlehre","nur in dieser Firma"]}]]
];
PAUK[10]=[
 ["Sozialkapital",[
  {c:"Was", a:"**tragfähige** Beziehungen zu anderen"},
  {c:"3 Gründe", t:"set", a:["Gefühl|Austausch","Hilfe|im Alltag","Information"]},
  {c:"2 Kosten", t:"set", a:["Zeit|Opportunität","Geld|Beiträge, Geschenke"]},
  {c:"Sicherung", a:"**Reziprozität**: Geben und Nehmen, Vertrauen"}]],
 ["Tragfähigkeit",[
  {c:"4 Dimensionen", t:"tab", a:["Spezifität|nur für bestimmte Lagen?","Qualität|wie gut ist sie?","Reichweite|wie viele Menschen?","Belastbarkeit|wie viel Einseitigkeit?"]},
  {c:"Wert", a:"hängt von der **Situation** ab"}]],
 ["Zeiteffekte",[
  {c:"3 Effekte", t:"tab", a:["Alter|gilt für alle in diesem Alter","Kohorte|gilt für den Geburtsjahrgang","Periode|gilt für alle zu dieser Zeit"], h:"Kirchgang: Kohorte, Scheidungsziffer: Periode"}]],
 ["Ungleichheit",[
  {c:"Hoher Status", t:"dir", a:["↑ schwache Bindungen","↑ starke Bindungen"]},
  {c:"Niedriger Status", a:"**doppelt** benachteiligt: weniger von beidem"},
  {c:"Rahmen", a:"Institutionen und Gelegenheiten prägen Sozialkapital"}]],
 ["Nicht verwechseln",[
  {c:"strong ↔ weak ties", t:"pair", a:["Eltern, Kinder","Vereinskollegen"]},
  {c:"Wofür?", t:"pair", a:["Pflege, Lebensrisiken","neue Infos, Jobs"]},
  {c:"Stärken", t:"pair", a:["Qualität, Belastbarkeit","Spezifität, Reichweite"]},
  {c:"Alter ↔ Kohorte", t:"pair", a:["wie alt bist du?","wann bist du geboren?"]}]]
];

/* THEO[Sitzung] = {i: Einstieg, g: [[Abschnitt, Erklärtext, [Kartennummern]], …]}. Der Erklärtext verbindet, die Einzelheiten kommen aus den Karten. */
const THEO={
1:{i:"Warum verhalten sich Menschen in einer Gesellschaft so regelmäßig, obwohl jeder für sich entscheidet? Diese Sitzung klärt, was mit Sozialstruktur gemeint ist, wie man früher über Klassen und Schichten nachgedacht hat und wo die Vorlesung selbst steht.",g:[
 ["Was ist Sozialstruktur?","Die Soziologie fragt nicht, warum ein einzelner Mensch etwas tut, sondern warum viele Menschen in ähnlicher Lage Ähnliches tun. Solche Muster entstehen durch soziale Regeln. Man sieht also die Struktur und schließt daraus auf die Regeln dahinter. Deshalb widerlegt ein Einzelfall nichts: Dass ein starker Raucher alt wird, ändert nichts am Durchschnitt.",[1,2,3,4,25,5,28,29]],
 ["Drei Faktoren prägen das Handeln","Diese drei Faktoren tauchen in fast jeder späteren Sitzung wieder auf. Restriktionen begrenzen von außen, Ressourcen erweitern den Spielraum, und der Lebensverlauf erinnert daran, dass Entscheidungen eine Vorgeschichte haben und mit anderen Menschen verbunden sind.",[9,6,7,8]],
 ["Sozialordnung und Ungleichheit","Jede Gesellschaft muss klären, welche Spielregeln gelten und wer was bekommt. Das ist die Sozialordnung. Sie soll nichts verschwenden und zugleich gerecht sein. Ungleichheit ist dabei nicht von vornherein gut oder schlecht.",[10,30,11]],
 ["Von den Ständen zur modernen Gesellschaft","Früher entschied die Geburt über den Stand, und das Recht sicherte diesen Unterschied ab. Mit der Moderne werden Menschen beweglicher, und die alte Ordnung löst sich auf. Damit stellt sich neu die Frage, wie man eine Gesellschaft überhaupt beschreiben kann.",[12,13,31,14,32,15,33,16]],
 ["Klassen und Schichten","Marx sieht nur eine entscheidende Frage: Wem gehören die Produktionsmittel? Weber findet das zu einfach und ergänzt Ansehen und Organisationskraft. Schichtmodelle zeichnen später ein feineres Bild mit einer breiten Mitte. Alle diese Modelle ordnen aber vor allem nach oben und unten.",[17,34,18,26,19,35,27,20,36]],
 ["Traditionell oder neu?","Die traditionelle Sicht beginnt bei Großgruppen, die Neue Sozialstrukturanalyse beim handelnden Menschen und seinen Merkmalen. Dahinter stehen zwei zugespitzte Menschenbilder. Die Vorlesung sucht einen Platz dazwischen.",[21,37,22,38,23]]]},
2:{i:"Wenn Gesellschaft aus dem Handeln einzelner Menschen entsteht, braucht man eine Vorstellung davon, wie Menschen entscheiden. Diese Sitzung liefert das Handwerkszeug für den Rest der Vorlesung.",g:[
 ["Wie handelt der Mensch?","Der Homo oeconomicus rechnet, der Homo sociologicus gehorcht Erwartungen. Beide Bilder sind absichtlich übertrieben. Selbst wer nur Rollen erfüllt, muss aber noch handeln. Deshalb gilt: Erklärt wird immer über einzelne Akteure, nie über „die Klasse“ oder „den Staat“ als handelndes Wesen.",[1,2,26,3,27,4,5]],
 ["Begrenzt vernünftig","Menschen wollen sinnvoll entscheiden, kennen aber die Zukunft nicht und können sich irren. Oft überlegen sie gar nicht, sondern folgen einer Routine. Der Homo socio-oeconomicus verbindet beide Menschenbilder: Er will das Beste für sich, richtet sich aber nach Erwartungen und lebt in einer sozialen Umgebung.",[6,28,9,30,23,7,25,8,29]],
 ["Modell und Theorie","Ein Modell vereinfacht, eine Theorie erklärt. Am Flugzeugmodell sieht man Flügel und Rumpf, aber nicht, warum ein Flugzeug fliegt. Dafür braucht man die Aerodynamik.",[10,11,12]],
 ["Die Coleman'sche Badewanne","Wie wird aus einer gesellschaftlichen Lage eine neue? Nicht direkt, sondern auf dem Umweg über Menschen: Die Situation wirkt auf sie, sie handeln, und die vielen Handlungen ergeben zusammen etwas Neues. Der Weg geht also erst nach unten, dann entlang und wieder hinauf.",[13,31,24,14]],
 ["Ressourcen und Restriktionen","Hier werden die Faktoren aus Sitzung 1 genauer. Kapital ist mehr als Geld: Auch Wissen und Beziehungen öffnen Türen.",[15,16,32]],
 ["Ungleichheit und Gerechtigkeit","Hobbes fürchtet ohne Staat den Krieg aller gegen alle. Rousseau hofft, dass ein Vertrag ungleiche Menschen vor dem Recht gleichmacht. Das Grundgesetz versteht Gleichheit vor allem als gleiche Chancen, nicht als gleiches Ergebnis.",[17,18,19,33,20,21]]]},
3:{i:"Güter sind knapp, Wünsche nicht. Jede Gesellschaft muss deshalb entscheiden, was sie herstellt, wie und für wen. Diese Sitzung erklärt, was Märkte gut können, wo sie versagen und warum es Sozialpolitik gibt.",g:[
 ["Knappheit braucht Ordnung","Im Schlaraffenland bräuchte niemand Wirtschaft. Weil Güter aber knapp sind, muss man sparsam mit ihnen umgehen. Wie das genau geschieht, ist nicht vorgegeben. Darum stellen sich jeder Gesellschaft dieselben drei Fragen.",[1,3,29,4,5,30,28,2]],
 ["Plan oder Markt","In der Planwirtschaft beantwortet eine zentrale Stelle die drei Fragen, in der Marktwirtschaft tun es viele Einzelne über Preise. In der Wirklichkeit sind Planwirtschaften an Kosten, fehlenden Anreizen und Zwang gescheitert.",[6,7,8]],
 ["Gibt es den Kapitalismus?","Die Bilder der Vorlesung zeigen beides: großes Elend und enorme Fortschritte. Die Antwort lautet deshalb, dass es nicht den einen Kapitalismus gibt. Er lässt sich politisch gestalten.",[10,32,26,9,31]],
 ["Drei Arten von Wohlfahrtsstaat","Länder regeln den Kapitalismus verschieden, je nachdem, wen sie in der Verantwortung sehen: den Einzelnen, die Familie oder den Staat. Mit dieser einen Frage lassen sich die drei Typen gut auseinanderhalten.",[11,13,12,33]],
 ["Wo der Markt versagt","Märkte funktionieren nur unter strengen Bedingungen. Problematisch wird es, wenn eine Handlung Dritte trifft, ohne dass jemand dafür bezahlt. Dann stimmt der Preis nicht, und der Staat kann nachhelfen.",[15,16,21,35]],
 ["Vier Güterarten und besondere Güter","Bei Gütern hilft es, zwei Fragen zu stellen: Kann ich jemanden ausschließen? Und nimmt meine Nutzung anderen etwas weg? Dazu kommen Güter, die Menschen zu wenig oder zu viel nutzen.",[17,18,19,34,20]],
 ["Wozu Sozialpolitik?","Sozialpolitik soll Schwächeren helfen und verhindern, dass Menschen überhaupt in Not geraten. Effizienz ist dabei ein Mittel, das oberste Ziel ist Gerechtigkeit.",[14,22,23,24,36]]]},
4:{i:"Krankheit, Alter und Arbeitslosigkeit kann jeden treffen. Diese Sitzung zeigt, warum ein freier Markt dagegen schlecht absichert und wie die fünf deutschen Sozialversicherungen funktionieren.",g:[
 ["Warum private Versicherung nicht reicht","Weder der Einzelne noch die Versicherung kennt das Risiko genau. Viele würden es unterschätzen. Und gerade die, die Schutz am nötigsten brauchen, müssten die höchsten Prämien zahlen. Deshalb sorgt die Gesellschaft gemeinsam vor.",[1,2,28,3,4,29]],
 ["Drei Prinzipien der Absicherung","Frag bei jeder Leistung zweierlei: Woher kommt das Geld, und wird Bedürftigkeit geprüft? Beiträge bedeuten Versicherung. Steuern ohne Prüfung bedeuten Versorgung. Steuern mit Prüfung bedeuten Fürsorge.",[5,30,6,26]],
 ["Wie die Sozialversicherung entstand","Die Industrialisierung brachte Fabrikarbeit, Unfälle und wachsende Städte. Zugleich wurde die Arbeiterbewegung stärker. Vor diesem Hintergrund entstanden ab 1883 die ersten Zweige.",[8,25,7]],
 ["Rente","Die Beiträge der heutigen Beschäftigten bezahlen die heutigen Renten. Wer mehr und länger eingezahlt hat, bekommt mehr. Weil die Gesellschaft altert, gerät dieses Verfahren unter Druck.",[9,31,10,32,11,33,12]],
 ["Krankheit","Hier zählt nicht, was man eingezahlt hat, sondern was man braucht. Den Beitrag bestimmt das Einkommen, die Leistung der Bedarf. Rund neun von zehn Menschen sind gesetzlich versichert.",[13,34,14,35,15]],
 ["Pflege","Die Pflegeversicherung ist die jüngste und bezahlt nur bis zu einer Obergrenze. Den Rest tragen die Betroffenen und ihre Familien.",[16,36,17,37,18,38]],
 ["Unfall und Arbeitslosigkeit","Die Unfallversicherung ist die Ausnahme: Nur die Arbeitgeber zahlen. Bei der Arbeitslosenversicherung ist der Unterschied zwischen Arbeitslosengeld I und Grundsicherung wichtig, denn das eine ist eine Versicherungsleistung, das andere nicht.",[19,39,20,40,21,41,22,42,43]],
 ["Alles im Überblick","Diese Tabelle ist der Kern der Sitzung. Merk dir vor allem die Abweichungen vom Normalfall.",[23,27,"soz3-k27"]]]},
5:{i:"Wer bestimmt eigentlich, wie viel jemand verdient? In Deutschland verhandeln darüber meist Verbände, nicht einzelne Personen. Diese Sitzung erklärt, wie das funktioniert und warum hohe Löhne nicht automatisch ein Nachteil sind.",g:[
 ["Zwei Seiten, zwei Verbände","Ein einzelner Beschäftigter ist gegenüber dem Betrieb schwach. Gewerkschaften gleichen das aus. Die Arbeitgeber haben sich ebenfalls zusammengeschlossen. Beide sind spiegelbildlich aufgebaut, doch die Gewerkschaften verlieren seit Jahrzehnten an Gewicht.",[1,24,2,3]],
 ["Wie Löhne entstehen","Der Staat hält sich heraus und garantiert nur, dass frei verhandelt werden darf. Merk dir zu jeder Ebene, wer am Tisch sitzt. Daran erkennst du den Vertragstyp.",[4,5,6,7,25,8]],
 ["Was für und gegen Flächentarife spricht","Für Betriebe sind Flächentarife planbar und nehmen den Druck, sich bei Löhnen zu unterbieten. Kritiker sagen: Wer drin ist, profitiert, wer draußen ist, findet schwerer Arbeit. Die Tarifbindung geht zurück.",[10,11,9,26]],
 ["Regeln im Betrieb","Im Betrieb selbst schützt das Kündigungsrecht, und der Betriebsrat redet mit. Er ist nicht dasselbe wie die Gewerkschaft: Er vertritt die Belegschaft eines Betriebs.",[12,13,14,15,27,16,17]],
 ["Ist Deutschland zu teuer?","Hohe Stundenlöhne sagen allein wenig. Entscheidend ist, was in dieser Stunde entsteht. Wer viel zahlt, aber noch mehr herstellt, produziert am Ende billiger. Genau das zeigt das Beispiel der zwei Autofirmen.",[19,29,20,30,21,22]],
 ["Das Modell Deutschland","Kollektive Verhandlungen und Einigung statt Konfrontation: Das ist der Kern. Dazu passen vergleichsweise wenige Streiktage.",[23,18,28]]]},
6:{i:"Bevölkerung verändert sich durch Geburten, Todesfälle und Wanderungen. Diese Sitzung nimmt sich die Geburten vor und fragt, warum Menschen Partnerschaften eingehen und Kinder bekommen oder eben nicht.",g:[
 ["Bevölkerung berechnen","Die Grundformel ist einfache Buchhaltung: Bestand plus Zugänge minus Abgänge. Zugänge sind Geburten und Zuzüge, Abgänge sind Sterbefälle und Fortzüge.",[1,22,2,3,23]],
 ["Haushalt, Familie, Lebensform","Im Alltag werfen wir diese Begriffe durcheinander. Haushalt fragt, wer zusammen wohnt und wirtschaftet. Familie fragt, wer verwandt ist. Eine Familie kann in mehreren Haushalten leben, und in einer Wohnung können mehrere Haushalte sein.",[4,5,24,6,7,25]],
 ["Partner finden und zusammenbleiben","Die Vorlesung betrachtet Partnerschaft nüchtern wie einen Markt mit Suchkosten und Unsicherheit. Wer länger sucht, findet vielleicht besser, zahlt aber mit Zeit. Beachte: Was beim Finden hilft, ist nicht dasselbe wie das, was eine Partnerschaft stabil hält.",[8,26,27,9,12,28,13,29]],
 ["Warum teilen Paare die Arbeit so auf?","Es gibt zwei Erklärungen, Macht und Effizienz, und meist wirken beide. Der Teufelskreis zeigt, wie eine kleine Anfangsentscheidung sich selbst verstärkt.",[10,11]],
 ["Kinder bekommen oder nicht","Auch hier wägen Menschen unter Unsicherheit ab. Zu den Kosten gehören nicht nur Ausgaben, sondern auch der Lohn, auf den jemand wegen der Betreuung verzichtet. Je besser jemand verdient, desto höher ist dieser Verzicht.",[14,15,30,16,17,31]],
 ["Was die Grafiken zeigen","In der Klausur zählen Richtungen, keine genauen Werte. Achte vor allem auf die Unterschiede zwischen Ost und West und zwischen den Bildungsgruppen.",[18,32,19,20,33,21,34]]]},
7:{i:"Gesundheit wirkt wie Privatsache oder Pech. Diese Sitzung zeigt, dass sie auch eine soziale Seite hat: Bildung und Einkommen hängen eng damit zusammen, wie lange und wie gesund Menschen leben.",g:[
 ["Was heißt gesund, was heißt krank?","Mortalität und Morbidität klingen ähnlich. Mortalität betrifft das Sterben, Morbidität das Erkranken. Über lange Zeit sind Seuchen zurückgegangen und Verschleißkrankheiten häufiger geworden, auch weil Menschen älter werden.",[1,2,3]],
 ["Was die Gesundheit beeinflusst","Neben den Genen begegnen dir hier wieder Ressourcen, Restriktionen und Lebensverlauf. Die Wirkung läuft in beide Richtungen: Schlechte Verhältnisse machen krank, und Krankheit verschlechtert die Verhältnisse.",[4,5,6,7,8]],
 ["Warum wir länger leben","Der größte Gewinn kam nicht allein aus der Medizin. Sauberes Wasser, besseres Essen, bessere Wohnungen und Arbeitsschutz haben ebenfalls viel bewirkt.",[9,18,10]],
 ["Ungleich gesund","Die Muster sind deutlich: Frauen leben länger als Männer, Wohlhabende länger als Arme, und höhere Bildung geht mit gesünderem Verhalten einher. Das setzt sich bei den Kindern fort.",[11,19,12,20,13]],
 ["Alternde Gesellschaft","Mehr alte Menschen bedeuten nicht automatisch mehr Krankheit. Es kommt darauf an, ob die gewonnenen Jahre krank oder gesund verbracht werden. Dafür stehen die Begriffe Expansion und Kompression.",[14,21,15,16,17,22]]]},
8:{i:"Menschen sind immer gewandert. Diese Sitzung erklärt, warum sie gehen, was das für die Länder bedeutet und woran man Integration erkennt.",g:[
 ["Warum Menschen wandern","Wanderung heißt, den Lebensmittelpunkt dauerhaft zu verlegen. Gründe zum Weggehen und Gründe zum Hingehen wirken zusammen, und oft entscheidet die ganze Familie.",[1,2,6]],
 ["Wer geht und wer bleibt","Ob jemand wirklich wandert, hängt wieder von Ressourcen, Restriktionen und Lebensverlauf ab. Und die Entscheidung fällt nicht nur einmal: Wer gegangen ist, kann zurückkehren oder weiterziehen.",[3,4,28,5,7,27]],
 ["Wer gewinnt, wer verliert?","Zieht eine Ärztin fort, fehlt sie ihrem Land und nützt dem anderen. Schickt sie Geld nach Hause oder kehrt mit Erfahrung zurück, kann auch die Heimat gewinnen.",[8,9,10]],
 ["Wanderungen im Überblick","Migration ist kein modernes Phänomen und selten eine Einbahnstraße. Innerhalb Deutschlands bleibt der Umfang erstaunlich gleich, über die Grenzen schwankt er stark.",[11,12,13,14]],
 ["Deutschland als Auswanderungsland","Aus Deutschland wandern auch viele Menschen aus. Deutsche, die gehen, sind überdurchschnittlich gebildet, und viele kommen zurück.",[15,16,17]],
 ["Deutschland als Einwanderungsland","Seit ihrer Gründung ist die Bundesrepublik auch ein Einwanderungsland. Die Gruppen sind sehr verschieden, deshalb helfen Pauschalurteile nicht weiter.",[18,19,20,21]],
 ["Integration","Esser unterscheidet vier Seiten: Sprache lernen, Positionen erreichen, Kontakte knüpfen, sich zugehörig fühlen. Integration braucht Bereitschaft auf beiden Seiten. Das Bewerbungsexperiment zeigt, dass schon ein Name die Chancen senken kann.",[22,23,24,25,26]]]},
9:{i:"Bildung kostet Zeit und Geld und zahlt sich erst später aus. Diese Sitzung erklärt, warum Familien darüber verschieden entscheiden und warum die Schule Unterschiede nicht nur abbaut.",g:[
 ["Was ist Wissen?","Wissen ist hier die Fähigkeit, Probleme zu lösen. Dazu gehören Fakten, Fertigkeiten und das Gespür für soziale Regeln.",[1,2,3,4]],
 ["Bildung als Investition","Wer studiert, verzichtet heute auf Lohn und hofft auf einen höheren später. Weil niemand die Zukunft kennt, kann man sich verschätzen. Ziel ist nicht möglichst viel Bildung, sondern die passende Menge.",[5,6,7,28,8,29,9]],
 ["Wie Familien entscheiden","Oft entscheiden die Eltern. Ihre Mittel, ihr Wissen und ihre Kontakte spielen mit. Akademiker wollen ihren Status erhalten und brauchen dafür das Studium der Kinder. Wer aufsteigen will, hat einen weiteren und riskanteren Weg.",[10,11,12,13,15,16]],
 ["Primärer und sekundärer Herkunftseffekt","Diese Unterscheidung wird gern verwechselt. Primär heißt: Die Herkunft beeinflusst die Leistung selbst. Sekundär heißt: Bei gleicher Leistung entscheiden Familien verschieden. Eine Probe hilft: Wären die Noten gleich, bliebe dann noch ein Unterschied? Wenn ja, ist es der sekundäre Effekt.",[14]],
 ["Wozu gibt es Schulen?","Das Bildungssystem bildet aus, vergibt Zeugnisse, sortiert und rechtfertigt damit Unterschiede. Es erzeugt also mit Absicht Ungleichheit. Gerecht ist das nur, wenn alle dieselben Chancen hatten.",[17,18,19,30]],
 ["Bildungsexpansion","Ab Ende der 1950er-Jahre wurde das Bildungssystem stark ausgebaut. Dahinter standen Wirtschaft, Kalter Krieg und die Idee, dass Bildung ein Grundrecht ist.",[20,21,22,23]],
 ["Was ungleich geblieben ist","Trotz Ausbau prägt die Herkunft weiter, welche Schule ein Kind besucht. An jeder Schwelle gehen Kinder aus Familien ohne Studium verloren, und das summiert sich.",[24,25,26,27]]]},
10:{i:"Wer jemanden kennt, kommt leichter weiter. Diese Sitzung untersucht Beziehungen als Kapital: Was kosten sie, was bringen sie, und wer hat wie viele davon?",g:[
 ["Beziehungen als Kapital","Freundschaften berechnet man normalerweise nicht. Trotzdem kosten sie Zeit und manchmal Geld, und sie helfen, wenn es darauf ankommt. Damit das Geben und Nehmen über lange Zeit klappt, braucht es Vertrauen.",[1,2,3,4,23,5,6]],
 ["Starke und schwache Bindungen","Enge Beziehungen tragen dich in der Not. Lockere Bekannte wissen Dinge, die deine Freunde nicht wissen. Deshalb sind schwache Bindungen bei der Jobsuche oft nützlicher. Am besten ist eine Mischung.",[7,8,9,10]],
 ["Wer hat welche Kontakte?","Menschen mit niedrigerem Status haben im Schnitt weniger schwache und auch weniger starke Bindungen. Die Vorlesung nennt das doppelte Benachteiligung.",[11,12,13,14,15,16]],
 ["Alter, Kohorte oder Periode?","Wenn sich Verhalten mit der Zeit ändert, gibt es drei mögliche Gründe. Liegt es am Lebensalter, am Geburtsjahrgang oder an einem Ereignis, das alle zur selben Zeit trifft? Frag immer: Wer ist betroffen?",[17,18,20,19]],
 ["Der Rahmen zählt","Ob Menschen Kontakte aufbauen, hängt auch von Einrichtungen und Gelegenheiten im Land ab. Der Ländervergleich spricht für einen Zusammenhang mit dem Sozialstaat.",[21,22]]]}
};

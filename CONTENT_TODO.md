# CONTENT_TODO — open questions about site content

Not deployed (`*.md` is excluded, `/CONTENT_TODO.md` redirects to `/404`).
Each item: location, original text, problem, closed question, and the safe version now
live on the site. Answer the question; the agent or you then update the source file.

## Allgemein / General

1. **Ignition SCADA**
   - Ort: `src/data/profile.json` → `primaryStack`; `src/data/skills.json` (Gruppe SCADA & Visualisierung).
   - Original: Ignition kam im Repo nirgends vor; nur das Upwork-Profil nennt es.
   - Problem: Kein Projekt im Repo belegt Ignition. Die MAC-Dashboards sind nicht als Ignition dokumentiert.
   - Frage: Wurden MAC-Dashboards (PRJ-01/02/03/05) mit Ignition gebaut? **Ja / Nein**. Falls nein: Ignition im Stack lassen? **Ja / Nein**.
   - Live jetzt: Ignition SCADA nur im Stack/Skills, in keinem Projekt genannt.
2. **Lesender Zugriff (read-only / non-intrusive)**
   - Ort: `profile.about`, Fallstudien.
   - Problem: Keine Quelle sagt, dass die Maschinenanbindung grundsätzlich nur lesend erfolgt (PRJ-03 konfiguriert sogar eine S7-1200 als OPC-UA-Server).
   - Frage: Ist "lesender Zugriff ohne Eingriff in die Maschinenprogramme" ein Grundsatz Ihrer Projekte? **Ja / Nein / nur bei: …**
   - Live jetzt: kein Read-only-Versprechen.
3. **Firmenname in Projekten vs. Upwork-Anonymität**
   - Ort: `projects.json` → `company` (PRJ-01…08 "PT Musashi Auto Parts Indonesia"), Titel PRJ-01 "MAC – Musashi Active Connection".
   - Problem: Upwork beschreibt dieselben Projekte anonym ("a multinational auto-parts plant"). Auf der Website war der Arbeitgeber bereits öffentlich und blieb deshalb stehen; neue Fließtexte nennen ihn nicht.
   - Frage: Projektseiten anonymisieren (Firmenfeld → "Multinationales Automobilzulieferwerk", MAC ohne Langform)? **Ja / Nein**
   - Live jetzt: Firmenname nur im Feld "Unternehmen" und im Titel von PRJ-01; Beranda/Fallstudien-Text anonym.
4. **"PT" vs. "PT."**
   - Ort: `projects.json` (`PT Musashi…`) vs. `experience.json` (`PT. Musashi…`).
   - Frage: Einheitlich **"PT"** oder **"PT."**?
   - Live jetzt: unverändert (beide Schreibweisen).

## PRJ-01 MAC

1. **"Standard-Referenzplattform für die wöchentliche Produktionsauswertung"**
   - Ort: Fallstudie → Ergebnis; Quelle `experience.json` (musashi-iot, Punkt 1).
   - Frage: Ist das weiterhin zutreffend und darf es öffentlich stehen? **Ja / Nein**
   - Live jetzt: Aussage steht (aus der Quelle übernommen).
2. **Welche Teilprojekte gehören zu MAC?**
   - Problem: Quelle nennt Schmiede, Wärmebehandlung, Energie, Materialfluss; ob das WLAN-Projekt (PRJ-07) und AGV/AMR (PRJ-06/08) als MAC-Teilprojekte zählen, ist nicht dokumentiert.
   - Frage: Gehören PRJ-06, PRJ-07, PRJ-08 zu MAC? **Ja / Nein** je Projekt.
   - Live jetzt: "u. a. Schmiede, Wärmebehandlung, Energie".

## PRJ-02 Schmiedepressen

1. **33 Parameter**
   - Ort: Kurzbeschreibung, Fallstudie; `experience.json`.
   - Original: Zusammenfassung "33 parameters per machine", Aufgabenliste "up to 33".
   - Problem: Widerspruch "genau 33" vs. "bis zu 33".
   - Frage: Haben **alle** 13 Maschinen 33 Parameter (**a**) oder je nach Maschine bis zu 33 (**b**)?
   - Live jetzt: "bis zu 33" (stimmt in beiden Fällen).
2. **Begründung Standard-Parametersatz**
   - Problem: Ziel "vergleichbar in den Dashboards" ist aus "standardized data acquisition" abgeleitet, nicht wörtlich belegt.
   - Frage: Trifft diese Begründung zu? **Ja / Nein**

## PRJ-04 Energieüberwachung

1. **Anomalieerkennung**
   - Original: "anomaly detection" (Aufgabenliste, alle Sprachen).
   - Problem: Upwork-Regel: keine KI-ähnlichen Aussagen, Alarme nur "rule-based".
   - Frage: War das eine regelbasierte Grenzwertprüfung im Dashboard? **Ja / Nein**. Falls ja, darf "regelbasierte Grenzwerte für auffälligen Verbrauch" ergänzt werden? **Ja / Nein**
   - Live jetzt: entfernt.
2. **~2 Stunden manuelles Ablesen pro Tag**
   - Quelle: `experience.json` (gemeinsam mit dem WLAN-Projekt genannt).
   - Frage: Gilt die Einsparung allein für die Energieüberwachung? **Ja / Nein**. Gemessen (**a**) oder geschätzt (**b**)?
   - Live jetzt: "rund 2 Stunden pro Tag" im Ergebnis von PRJ-04.
3. **RS-485**
   - Problem: Aus "Modbus RTU" abgeleitet (serieller Bus), nicht wörtlich in der Quelle.
   - Frage: Laufen die Modbus-RTU-Zähler über RS-485? **Ja / Nein**. Über welchen Umsetzer auf TCP (Gerätename)? **…**
   - Live jetzt: "Modbus RTU (seriell, RS-485)" im Datenfluss.

## PRJ-05 Wärmebehandlung

1. **Warum eine Keyence KV-8000 als zentrale Abfragestation?**
   - Problem: Die Quelle nennt die Funktion, nicht den Grund.
   - Frage: Grund (**a**) die Mitsubishi-Modelle bzw. Schreiber direkt einheitlich abfragen, (**b**) Netzlast/Entkopplung vom Werksnetz, (**c**) anderer: …
   - Live jetzt: nur die Funktion, keine Begründung.
2. **Warum USR-Gateways an den Maschinen?**
   - Frage: Grund (**a**) WLAN-Anbindung der Maschinen, (**b**) Protokollumsetzung, (**c**) anderer: …
   - Live jetzt: nur die Funktion.

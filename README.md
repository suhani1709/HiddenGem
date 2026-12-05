# HiddenGems Marathi language support

The site language selector saves the choice in browser storage and applies the
English/Marathi interface translations from `client/js/language.js` on each
page. Place names and visitor information are stored as explicit Marathi
columns in MySQL; this keeps the original English values intact and lets the
API fall back to English whenever a Marathi value is blank.

## Database setup

Back up the database, then run these migrations in order against the configured
`hidden_gems` database:

```sh
mysql -u root -p hidden_gems < server/migrations/001_add_marathi_place_translations.sql
mysql -u root -p hidden_gems < server/migrations/002_seed_marathi_explore_translations.sql
mysql -u root -p hidden_gems < server/migrations/003_seed_marathi_place_details.sql
```

The first migration adds Marathi columns. The second seeds Marathi names,
locations, descriptions, and category names for the existing places. The third
seeds Marathi about, history, visiting-time, fee, hours, and travel-tip text
shown in place details. The seed migrations can be rerun safely without
overwriting existing non-empty translations. Add translations for other
visitor-information fields by entering Marathi values in the corresponding
`*_mr` columns. For example:

```sql
UPDATE places
SET name_mr = 'सिंहगड किल्ला',
    location_mr = 'पुणे, महाराष्ट्र',
    description_mr = 'येथील ऐतिहासिक किल्ला आणि सह्याद्रीचे सुंदर दृश्य अनुभवता येते.'
WHERE name = 'Sinhagad Fort';
```

The schema migration adds Marathi columns for category names and the place
name, description, location, about text, history, best visiting time, entry fee,
opening hours, travel tips, safety information, and directions. The second
migration also fills category `name_mr` values for known categories.

## API and content entry

Place list and detail requests accept `?lang=mr`, for example
`GET /api/places?lang=mr` or `GET /api/places/1?lang=mr`. The response uses
Marathi values where supplied and keeps the English value as a fallback.
Authenticated place creation and update requests can include both sets of
fields, such as `name`/`name_mr`, `description`/`description_mr`, and
`location`/`location_mr`.

The UI dictionary covers site labels and messages. Database text and
user-generated reviews require a Marathi translation to be supplied by an
administrator; the app does not send content to an external translation
service or overwrite English content. Names, emails, and user-submitted review
text are not automatically translated.
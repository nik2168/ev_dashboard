# EV Population Analytics Dashboard (MapUp Assessment)

A frontend analytics dashboard built from the **Electric Vehicle Population** CSV dataset. The UI uses the **Horizon Tailwind React** component structure, with **React Router** navigation and **ApexCharts** visualizations.

## Quick overview

- **Dataset**: `public/data/Electric_Vehicle_Population_Data.csv`
- **Dashboard page**: `src/views/admin/ev/index.jsx`
- **Analytics pipeline**:
  - CSV parsing: `src/utils/csv.js`
  - Aggregations/insights: `src/utils/evData.js`
- **Navigation**: Sidebar routes are defined in `src/routes.js`

### Current insights included

- KPIs: total vehicles, average/max range, CAFV eligibility rate, unique makes/models, year range
- Charts:
  - Registrations by year (line)
  - BEV vs PHEV split (pie)
  - CAFV eligibility breakdown (pie)
  - Electric range distribution (bar / histogram)
  - Top makes / models / counties (bars)
  - Average range by make (bar)

## Setup

From the `frontend/` folder:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Folder structure (high-level)

```text
frontend/
  public/
    data/
      Electric_Vehicle_Population_Data.csv
  src/
    main.jsx                 # Vite entry (mounts BrowserRouter + App)
    App.jsx                  # Top-level route switch (admin/auth/rtl)
    routes.js                # Sidebar + route definitions
    index.css                # Tailwind base + global styles/fonts

    utils/
      csv.js                 # CSV parsing (handles quotes/commas/newlines)
      evData.js              # Metrics + aggregations used by the dashboard

    views/
      admin/
        ev/
          index.jsx          # EV dashboard (charts + insights)
        about/
          index.jsx          # About page (dummy content)
        profile/
          index.jsx          # Profile page (dummy content)

    layouts/
      admin/
        index.jsx            # Sidebar + navbar shell + admin routes
      auth/
        index.jsx            # Auth layout + routes
      rtl/
        index.jsx            # RTL layout (kept from template)

    components/
      sidebar/               # Sidebar UI + links renderer
      navbar/                # Top navbar
      card/                  # Card primitives
      widget/                # KPI widget component
      charts/                # ApexCharts wrappers (Line/Bar/Pie)
      ...                    # Other UI primitives from the template
```

## Notes

- The dashboard loads the CSV **client-side** from `public/data/`.
- Absolute-style imports like `components/...` and `views/...` work via aliases in `vite.config.js`.

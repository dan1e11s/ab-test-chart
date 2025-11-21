# A/B Test Chart

Interactive Line Chart for visualizing A/B test statistics

## Demo

[Live Demo on GitHub Pages](https://dan1e11s.github.io/ab-test-chart/)

## Tech Stack

- **React 18** + **TypeScript**
- **Recharts** - charting library
- **date-fns** - date formatting
- **html2canvas** - chart export
- **CSS Modules** - component styling
- **Vite** - build tool
- **FSD (Feature-Sliced Design)** - architecture

## Features

### Core Features

- [x] Conversion rate line chart for all variations (displayed as percentages)
- [x] Vertical line and tooltip popup on hover with daily data
- [x] At least one variation always selected
- [x] Automatic X/Y axes adaptation when toggling variations
- [x] Responsive layout (671px - 1300px)
- [x] Variations selector (dropdown with checkboxes)
- [x] Day / Week granularity selector

### Bonus Features

- [x] Zoom / Reset zoom controls
- [x] Line style selector (Line, Smooth, Step)
- [x] Light / Dark theme toggle
- [x] Export chart to PNG

## Project Structure (FSD)

```
src/
├── app/                    # App entry, global styles
├── widgets/
│   └── chart/              # Main chart widget
│       └── ui/
│           ├── ChartWidget/
│           ├── LineChart/
│           └── ChartTooltip/
├── features/
│   └── theme-toggle/       # Theme switching feature
├── entities/
│   ├── variation/          # Variation entity & model
│   └── chart-data/         # Chart data entity & model
├── shared/
│   ├── types/              # TypeScript types
│   ├── lib/                # Utilities (colors, dateFormat)
│   └── ui/                 # UI components (Dropdown, IconButton)
├── data.json               # Source data
└── main.tsx                # Entry point
```

## Local Setup

```bash
# clone repository
git clone <repo-url>
cd ab-test-chart

# install dependencies
npm install

# run development server
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

## Deploy to GitHub Pages

```bash
# build the project
npm run build

# the dist/ folder contains the production build
# deploy it to GitHub Pages
```

## Visualization Library

**Recharts** was chosen for the following reasons:

- Built specifically for React with declarative API
- Good TypeScript support
- Built-in responsive container
- Easy customization of tooltips and axes
- Support for various line types (monotone, linear, step)
- Active maintenance and documentation

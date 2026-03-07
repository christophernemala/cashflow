# Cash Flow Intelligence Platform

A premium enterprise-grade financial analytics platform built for GCC industrial companies. This platform provides real-time cash visibility, working capital analytics, treasury control, and executive forecasting.

## 🌟 Features

### Landing Page
- **3D Motion Graphics**: Cinematic hero section with React Three Fiber
- **Feature Showcase**: Premium animated feature cards
- **KPI Preview**: Real-time executive KPI cards
- **Workflow Visualization**: Complete process flow from upload to export
- **Dashboard Preview**: Interactive preview of analytics capabilities

### Dashboard
- **Executive KPI Zone**: 12+ real-time financial metrics with trends
  - Total Cash Inflow/Outflow
  - Net Cash Flow
  - Opening/Closing Balance
  - Free Cash Flow
  - Working Capital
  - Receivable/Payable Days
  - Cash Conversion Cycle
  - EBITDA Cash Conversion
  - Forecast Cash Position

- **Financial Charts**:
  - Cash Flow Trend (Line Chart)
  - Inflow vs Outflow (Bar Chart)
  - Monthly Liquidity Position (Area Chart)
  - Bank Balance Distribution (Donut Chart)

- **Data Tables**:
  - Sortable, filterable transaction tables
  - Search functionality
  - Pagination
  - Export capabilities

### Excel Import System
- **File Upload**: Drag & drop Excel files (.xlsx, .xls)
- **Sheet Selection**: Choose from multiple workbook sheets
- **Field Mapping**: Automatic or manual column mapping
- **Data Validation**: Ensure data quality and completeness
- **Real-time Preview**: View data before importing
- **Instant Visualization**: Dashboard updates immediately

### Export Center
- **Multiple Formats**:
  - Excel (.xlsx) - Full dataset with KPIs
  - CSV (.csv) - Data analysis ready
  - PDF (.pdf) - Executive reports
  - PNG (.png) - Chart images

- **Export Options**:
  - Current filters only
  - All data
  - Custom ranges
  - Selected visualizations

## 🎨 Design System

### Colors
- **Metallic Graphite**: `#121417` - Primary background
- **Deep Navy**: `#0B1F3A` - Secondary background
- **Steel Blue**: `#2F5D8A` - Accents
- **Copper Orange**: `#C97432` - Highlights
- **Gold Accent**: `#D4AF37` - Primary actions
- **Light Surface**: `#F4F6F8` - Text

### Typography
- **Primary Font**: Inter - Clean, modern sans-serif
- **Finance Font**: IBM Plex Mono - Monospace for numbers

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **3D Graphics**: React Three Fiber + Three.js
- **Charts**: Recharts
- **Excel Processing**: SheetJS (xlsx)
- **State Management**: Zustand
- **Tables**: TanStack Table
- **PDF Export**: jsPDF
- **Image Export**: html-to-image

## 📦 Installation

```bash
# Navigate to project directory
cd /app/cashflow-platform

# Install dependencies
yarn install

# Start development server
yarn dev
```

The application will be available at `http://localhost:3000`

## 🚀 Usage

### 1. Landing Page
Navigate to the home page to see the premium 3D landing experience. Click "Open Dashboard" or "Upload Excel" to get started.

### 2. Load Sample Data
On the dashboard, click "Load Sample Data" to populate with 500 sample transactions for demo purposes.

### 3. Import Your Data
1. Click "Import Data" in the top bar or navigate to Import Center
2. Upload your Excel file
3. Select the worksheet containing your data
4. Map your columns to the required fields (Date and Amount are mandatory)
5. Click "Import Data" to load into the dashboard

### 4. Analyze & Visualize
- View executive KPIs updated in real-time
- Explore interactive charts
- Filter data by date, entity, category, customer, or currency
- Drill down into specific metrics

### 5. Export Reports
1. Navigate to Export Center
2. Choose your export format (Excel, CSV, PDF, PNG)
3. Configure export settings
4. Download your reports

## 📊 Data Model

### Transaction Fields
```typescript
{
  id: string;
  date: Date | string;
  entity: string;
  category: string;
  customer: string;
  invoiceNumber: string;
  amount: number;
  inflow: number;
  outflow: number;
  bankBalance: number;
  currency: string;
  reference: string;
  costCenter: string;
  accountType: string;
}
```

### Required Fields for Import
- **Date**: Transaction date
- **Amount**: Transaction amount

### Optional Fields
All other fields are optional but recommended for comprehensive analytics.

## 🎯 Key Features

### Real-time Updates
- All charts and KPIs update instantly when data changes
- Filter changes reflect across entire dashboard
- Hot reload enabled for development

### Responsive Design
- Desktop-first approach optimized for financial analysis
- Adapts to different screen sizes
- Touch-friendly interface

### Performance
- Efficient state management with Zustand
- Optimized chart rendering
- Lazy loading for large datasets
- Memoized calculations

### Security
- Client-side Excel parsing (no server upload)
- Local state management
- Export encryption ready

## 🧪 Sample Data

The platform includes a sample data generator that creates realistic financial transactions:
- 500 transactions across 12 months
- Multiple entities and cost centers
- Diverse categories and customers
- Realistic inflow/outflow patterns
- Multiple currencies (AED, USD, EUR)

## 📁 Project Structure

```
cashflow-platform/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Landing page
│   │   ├── dashboard/         # Dashboard pages
│   │   │   ├── page.tsx       # Main dashboard
│   │   │   └── export/        # Export center
│   │   ├── import/            # Import workflow
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── 3d/                # Three.js components
│   │   ├── charts/            # Chart components
│   │   ├── dashboard/         # Dashboard layout
│   │   ├── kpi/               # KPI cards
│   │   ├── landing/           # Landing page sections
│   │   └── tables/            # Data tables
│   ├── state/
│   │   └── store.ts           # Zustand store
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   └── utils/
│       ├── calculations.ts    # KPI calculations
│       ├── excelParser.ts     # Excel import/export
│       ├── formatters.ts      # Number/date formatters
│       └── sampleData.ts      # Sample data generator
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette.

### Branding
Update company name in:
- `/src/app/layout.tsx` (metadata)
- `/src/components/dashboard/DashboardLayout.tsx` (sidebar)
- `/src/components/landing/Footer.tsx`

### KPIs
Modify KPI calculations in `/src/utils/calculations.ts`

### Charts
Customize chart configurations in `/src/components/charts/`

## 🔧 Development

```bash
# Development mode with hot reload
yarn dev

# Build for production
yarn build

# Start production server
yarn start

# Run linter
yarn lint
```

## 📝 Notes

- The platform is optimized for Chrome/Edge browsers
- Excel files should be in .xlsx or .xls format
- Maximum recommended dataset size: 10,000 transactions
- For larger datasets, consider implementing pagination

## 🌍 Browser Support

- Chrome/Edge (Recommended)
- Firefox
- Safari
- Modern browsers with WebGL support (for 3D graphics)

## 📄 License

MIT License - Built for Core Metals Company

## 🤝 Support

For support, feature requests, or bug reports, please contact the development team.

---

**Built with ❤️ for CFOs and Finance Teams in the GCC Region**

# tenders.fyi

A comprehensive platform for tracking and discovering Saudi government tenders from the Etimad platform.

## 🎯 Overview

tenders.fyi is a Next.js application with a Python scraper backend that monitors the Saudi government's Etimad platform for new tenders, providing real-time updates, smart filtering, and comprehensive project details.

## 🚀 Features

- **Real-time Monitoring**: Continuous scraping of Etimad platform
- **Smart Filtering**: Filter by sector, value, location, and deadline
- **Deadline Tracking**: Automated reminders for important deadlines
- **Government Focus**: Specialized in Saudi government tenders
- **Modern UI**: Built with Next.js 15, Tailwind CSS, and shadcn/ui
- **Mono Theme**: Clean, professional design with Geist Mono font

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Modern UI components
- **Mono Theme** - Professional monospace design

### Backend (Complete)
- **Python 3.8+** - Scraping and data processing
- **FastAPI** - REST API for frontend integration
- **SQLite** - Local database for tender storage
- **Requests** - HTTP client for API calls
- **Pandas** - Data processing and Excel export
- **OpenPyXL** - Excel formatting with highlighting
- **Schedule** - Automated scraping intervals

## 📁 Project Structure

```
tenders.fyi/
├── src/
│   ├── app/
│   │   ├── api/tenders/     # API endpoints
│   │   ├── tenders/         # Tenders listing page
│   │   ├── globals.css      # Global styles with mono theme
│   │   └── page.tsx         # Landing page
│   └── components/ui/       # shadcn/ui components
├── python-scraper/          # Python scraper (Phase 2)
│   ├── src/                 # Source code
│   ├── data/                # Database and data files
│   ├── logs/                # Log files
│   └── requirements.txt     # Python dependencies
└── public/                  # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Python 3.8+ (for Phase 2)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tenders.fyi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Python Scraper Setup

1. **Navigate to Python scraper directory:**
   ```bash
   cd python-scraper
   ```

2. **Run the startup script:**
   ```bash
   ./start.sh scrape    # Run scraper once
   ./start.sh api       # Start API server
   ./start.sh all       # Run scraper + API
   ```

3. **Or install manually:**
   ```bash
   pip3 install -r requirements.txt
   python3 src/main.py scrape
   ```

4. **Start the API server:**
   ```bash
   python3 src/main.py api
   ```
   The Python API will be available at [http://localhost:8000](http://localhost:8000)

### Available Scripts

- `npm run dev` - Start development server (standard webpack)
- `npm run dev:turbo` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design System

The project uses a custom mono theme with the following characteristics:

- **Font**: Geist Mono (monospace)
- **Colors**: Monochromatic palette with subtle grays
- **Radius**: 0rem (sharp corners)
- **Shadows**: Minimal shadows for clean look
- **Dark Mode**: Full dark mode support

## 📊 Current Status

### ✅ Phase 1 - Frontend Setup (Complete)
- [x] Next.js project initialization
- [x] shadcn/ui setup with mono theme
- [x] Landing page with hero section
- [x] Tenders listing page with mock data
- [x] API structure for Python integration
- [x] Responsive design and modern UI

### ✅ Phase 2 - Python Scraper (Complete)
- [x] Python scraper for Etimad platform
- [x] Database integration (SQLite)
- [x] Real-time data updates
- [x] API endpoints for frontend (FastAPI)
- [x] Automated scheduling
- [x] Excel export with highlighting
- [x] Comprehensive error handling
- [x] Health monitoring

## 🌐 Etimad Platform

The scraper targets the Saudi government's Etimad platform:
- **URL**: https://etimad.sa
- **Focus**: Government tenders and procurement
- **Data**: Tender details, deadlines, values, entities

## 📝 API Endpoints

### GET /api/tenders
Retrieve filtered list of tenders

**Query Parameters:**
- `search` - Search in title and entity
- `sector` - Filter by sector
- `location` - Filter by location
- `status` - Filter by status

**Response:**
```json
{
  "tenders": [...],
  "total": 150,
  "lastUpdated": "2025-01-15T10:30:00Z"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please open an issue on GitHub.

---

**Built with ❤️ for the Saudi business community**
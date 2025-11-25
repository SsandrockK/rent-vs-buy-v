# Rent vs Buy Calculator

An interactive financial calculator that helps you make one of life's biggest decisions: should you rent or buy a home?

Built with React, TypeScript, and modern web technologies to provide clear, data-driven insights into the true costs of homeownership vs renting.

## Features

- **3-Step Interactive Flow**: Simple, guided process from location selection to personalized results
- **Live What-If Analysis**: Adjust assumptions with sliders and watch the chart update in real-time
- **Beautiful Data Visualization**: Interactive net worth chart showing your financial trajectory under both scenarios
- **Location-Based Data**: Pre-loaded with median prices, property taxes, and appreciation rates for 50+ US metro areas
- **Comprehensive Calculations**: Includes mortgage payments, taxes, insurance, maintenance, PMI, investment returns, and tax deductions
- **Mobile Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Polished UI with transitions and micro-interactions powered by Framer Motion

## Technology Stack

- **React** - UI framework
- **TypeScript** - Type safety and better developer experience
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first styling with warm sunset color scheme
- **Recharts** - Interactive data visualization
- **Framer Motion** - Smooth animations and transitions
- **Zustand** - Lightweight state management

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/SsandrockK/rent-vs-buy.git
cd rent-vs-buy

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## How It Works

1. **Location & Basics** - Select your metro area and enter your current rent, income, and down payment
2. **Key Assumptions** - Adjust mortgage rates, home appreciation, investment returns, and timeline
3. **Results** - See a clear recommendation with an interactive chart comparing net worth over time

The calculator runs comprehensive financial projections including:
- Monthly mortgage payments (principal, interest, PMI if applicable)
- Property taxes and homeowners insurance
- Maintenance costs and closing costs
- Tax benefits from mortgage interest deduction
- Opportunity cost of investing rent savings
- Home appreciation and equity building

## Data Sources

Metro area data includes:
- Median home prices and rent (Zillow, 2024)
- Property tax rates by county
- Historical appreciation rates (10-year average)
- State and local tax information

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

MIT License - feel free to use this project for your own financial planning or as a learning resource.

## Acknowledgments

Built with assistance from [Claude Code](https://claude.com/claude-code)

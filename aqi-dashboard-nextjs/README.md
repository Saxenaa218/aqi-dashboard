# Live AQI Dashboard - Next.js

A modern, real-time Air Quality Index (AQI) monitoring dashboard built with Next.js, Redux Toolkit, and Tailwind CSS.

## 🌟 Features

- **Real-time Data**: Live WebSocket connection for continuous AQI updates
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Interactive Charts**: Dynamic charts powered by Highcharts
- **City Monitoring**: Track AQI levels across major Indian metropolitan cities
- **Statistical Overview**: Quick stats cards showing average, highest, and lowest AQI values
- **Connection Status**: Visual indicator for WebSocket connection status
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🚀 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Charts**: Highcharts with React integration
- **Real-time Data**: WebSocket connection
- **Deployment Ready**: Optimized for Vercel deployment

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aqi-dashboard-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the dashboard in action.

## 📊 Dashboard Components

### 1. **Connection Status**
- Real-time WebSocket connection indicator
- Shows connection state and status messages

### 2. **Statistics Cards**
- Cities monitored count
- Average AQI across all cities
- Highest AQI with city name
- Lowest AQI with city name

### 3. **AQI Data Table**
- Current AQI values for each city
- Color-coded AQI status indicators
- Last updated timestamps
- AQI status descriptions

### 4. **Historical Chart**
- Interactive line chart showing AQI trends
- Multiple city data series
- Color-coded AQI ranges
- Responsive chart design

### 5. **AQI Scale Reference**
- Visual guide to AQI levels
- Color-coded ranges from Good to Hazardous
- Quick reference for understanding values

## 🎨 Design Features

- **Gradient Backgrounds**: Modern gradient styling
- **Shadow Effects**: Subtle shadows for depth
- **Animated Elements**: Loading spinners and transitions  
- **Color-coded AQI**: Intuitive color system for air quality levels
- **Responsive Grid**: Flexible layouts for all screen sizes

## 📱 Responsive Design

The dashboard is fully responsive with:
- Mobile-first approach
- Flexible grid systems
- Adaptive chart sizing
- Touch-friendly interactions

## 🔧 Configuration

### Environment Variables

The dashboard connects to a WebSocket endpoint. You can modify the WebSocket URL in:
```typescript
// src/hooks/useSocket.ts
const newSocket = new WebSocket("wss://city-ws.herokuapp.com");
```

### Customization

- **Colors**: Modify Tailwind classes in components
- **Chart Settings**: Update Highcharts configuration in `AQIChart.tsx`
- **Cities**: WebSocket data determines which cities are displayed
- **Update Frequency**: Controlled by WebSocket server push frequency

## 📈 AQI Scale

| Range | Status | Color | Description |
|-------|--------|-------|-------------|
| 0-50 | Good | Green | Air quality is satisfactory |
| 51-100 | Moderate | Yellow-Green | Acceptable for most people |
| 101-200 | Unhealthy for Sensitive Groups | Yellow | Sensitive individuals may experience problems |
| 201-300 | Unhealthy | Orange | Everyone may experience problems |
| 301-400 | Very Unhealthy | Red | Health warnings of emergency conditions |
| 401-500 | Hazardous | Dark Red | Health alert - everyone may experience serious health effects |

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Deploy with default settings** - Vercel automatically detects Next.js
3. **Environment variables** - Add any required environment variables in Vercel dashboard

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## 🧪 Development

### Project Structure

```
src/
├── app/                 # Next.js App Router
├── components/          # React components
├── hooks/              # Custom hooks
├── lib/
│   ├── redux/          # Redux store and slices
│   └── utils/          # Utility functions
└── types/              # TypeScript type definitions
```

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Highcharts** - For excellent charting capabilities
- **Tailwind CSS** - For the utility-first CSS framework
- **Next.js Team** - For the amazing React framework
- **Environmental Data Sources** - For providing real-time AQI data

## 📞 Support

If you have any questions or need help with the dashboard, please:

1. Check the existing issues
2. Create a new issue with detailed information
3. Provide steps to reproduce any bugs

---

Built with ❤️ for environmental awareness and public health monitoring.

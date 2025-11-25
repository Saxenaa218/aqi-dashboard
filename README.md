# Citywise AQI dashboard
This dashboard lets user to get idea about the air quality of indian metro cities.

## Getting Started
* [URL](https://saxenaa218.github.io/aqi-dashboard/)

## Technologies Used
* React with TypeScript
* Redux for state management
* **Tailwind CSS** for styling and responsive design
* Highcharts for data visualization
* WebSocket for real-time data updates

## Tailwind CSS Integration
This project now uses **Tailwind CSS** for styling, providing:
- **Utility-first CSS framework** for rapid UI development
- **Responsive design** with mobile-first approach
- **Modern color palette** and consistent spacing
- **Hover effects** and smooth transitions
- **Clean, professional appearance** with shadows and rounded corners

### Tailwind Features Implemented:
- Container layouts with `container mx-auto`
- Typography with `text-3xl font-bold text-gray-800`
- Spacing with `px-4 py-8 mb-8 space-y-8`
- Backgrounds and cards with `bg-white rounded-lg shadow-md`
- Tables with proper styling and hover effects
- Color-coded AQI values using Tailwind color classes
- Responsive design with `md:flex md:max-w-2xl`

## Implementation Approach
#### Sample State Object skeleton
* HistoryObject (State structure responsible for table and chart data).
* Cities as keys and queue as values (queue's last element gets visible in Table as it is the latest ones).
* Queue has maximum length of 10 for being lightweight.
* Below is a sample history object
```
    {
        "Delhi": [
          {
            "city": "Delhi",
            "aqi": 303.9955573644944,
            "timeStamp": 23
          },
          {
            "city": "Delhi",
            "aqi": 303.0473196100626,
            "timeStamp": 1111111
          }
        ],
        "Mumbai": [
          {
            "city": "Mumbai",
            "aqi": 180.4532880409185,
            "timeStamp": 23433
          }
        ],
        "Bengaluru": [
          {
            "city": "Bengaluru",
            "aqi": 90.23942071701057,
            "timeStamp": 2343223
          }
        ]
    }
```
* Implemented a table with the latest AQI of a city
* Implemented a chart with at max 10 most recent AQI's of every city.
** whenever any city's AQI queue gets with length 10 old most one gets removed

### Installing
* Fork this repository from below link.
  [Repository](https://github.com/Saxenaa218/aqi-dashboard)
* Clone the repo using
  ```
    git clone <link to forked repo>
  ```
* Change directory
  ```
    cd <Folder Name>
  ```
* Install dependencies
  ```
    npm install --legacy-peer-deps
  ```
* Run app
  ```
    npm start
  ```

**Note**: This project uses `--legacy-peer-deps` and `--openssl-legacy-provider` flags for compatibility with older React Scripts and Node.js versions.

## Styling with Tailwind CSS
The project uses Tailwind CSS for all styling. Key classes used include:
- **Layout**: `container`, `mx-auto`, `px-4`, `py-8`
- **Typography**: `text-3xl`, `font-bold`, `text-gray-800`
- **Spacing**: `mb-8`, `space-y-8`, `p-6`
- **Background**: `bg-white`, `bg-gray-100`, `bg-gray-50`
- **Effects**: `rounded-lg`, `shadow-md`, `hover:bg-gray-50`
- **Colors**: `text-green-600`, `text-red-500`, `text-yellow-500`

## Authors
[@saxenaa218](https://github.com/saxenaa218)

## Acknowledgments
* [Highcharts](https://www.highcharts.com/)
* [Tailwind CSS](https://tailwindcss.com/)

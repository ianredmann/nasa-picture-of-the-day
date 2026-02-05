# NASA Picture of the Day 🚀

A simple, clean web application that displays NASA's Astronomy Picture of the Day (APOD) for any date you choose.

## Features

- Search for NASA's picture of the day by entering any date
- View high-quality space images from NASA's archives
- Read detailed descriptions and explanations for each image
- Clean, space-themed user interface

## Demo

Enter a date in YYYY-MM-DD format (e.g., 2024-01-15) and click Search to see NASA's featured astronomy picture and description for that day.

## Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and responsive design
- **JavaScript (ES6)** - API integration and DOM manipulation
- **NASA APOD API** - Data source for astronomy pictures

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection to fetch data from NASA's API

### Installation

1. Clone this repository:
```bash
git clone https://github.com/YOUR_USERNAME/nasa-picture-of-the-day.git
```

2. Navigate to the project directory:
```bash
cd nasa-picture-of-the-day
```

3. Open `nasaapi.html` in your web browser, or use a local server:
```bash
# If you have Node.js installed, you can use:
npx live-server
```

## Usage

1. Open the website in your browser
2. Enter a date in the format: YYYY-MM-DD (e.g., 2024-01-15)
3. Click the "Search" button
4. View the space image and read its description

## API Key

This project uses NASA's APOD API. The current API key included is a demo key. For production use or higher rate limits, you can get your own free API key at [NASA's API Portal](https://api.nasa.gov/).

To use your own API key, replace the key in `nasaapi.js`:
```javascript
// Replace this key with your own
const API_KEY = 'YOUR_API_KEY_HERE';
```

## Project Structure

```
nasa-picture-of-the-day/
│
├── nasaapi.html       # Main HTML file
├── nasaapi.js         # JavaScript for API calls and DOM manipulation
├── style.css          # Styling and layout
├── package.json       # Node.js dependencies (if needed)
└── README.md          # Project documentation
```

## Future Enhancements

- Add date picker for easier date selection
- Implement date validation
- Add loading spinner while fetching data
- Support for video content (some APOD entries are videos)
- Save favorite images
- Share functionality for social media

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- NASA for providing the amazing APOD API
- All the astronomers and space photographers whose work is featured

## Contact

Feel free to reach out if you have any questions or suggestions!

---

**Note:** This is a portfolio project demonstrating API integration and web development skills.

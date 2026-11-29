# AgriGuard AI Assistant

AgriGuard is an agricultural assistant for crop notes, task scheduling, and expense tracking. The public GitHub Pages build does not call Gemini. Chat on that site shows a short notice because no API key is included in the bundle.

## Public GitHub Pages

After a push to `main`, `.github/workflows/deploy-pages.yml` builds `project/` and publishes `project/dist` to the `gh-pages` branch at `/`. The site URL is `https://jiyasingh18.github.io/AgriGuard/`.

The workflow sets `VITE_GEMINI_API_KEY` and `VITE_OPENWEATHER_API_KEY` to empty strings. Do not commit a `.env` file or put those keys in the workflow.

Without those keys:

- The app shell, scheduler, and expense tracker still load.
- Sending a chat message or uploading an image shows a notice that Gemini chat is not available.
- The scheduler does not show live weather. It shows a notice that no OpenWeather API key is configured.

## Features

Gemini image analysis and chat answers run only in a private build that supplies `VITE_GEMINI_API_KEY`. The public Pages site does not include that key. The scheduler does not call OpenWeather.

- **Image Analysis**: Upload crop and soil images for AI-powered analysis
- **Expert Advice**: Get detailed recommendations for crop care and management
- **Task Scheduling**: Manage watering, fertilizing, and pesticide application schedules
- **Real-time Assistance**: Get instant answers to your farming questions

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For a private local build only, create a gitignored `.env` file in `project/` (never commit it):
   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```
   Leave it unset for the public site. The Pages workflow does not read repository secrets. `VITE_OPENWEATHER_API_KEY` is not used to fetch a forecast.

4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

### Chat Interface
- Upload images of crops or soil for analysis
- Ask questions about farming practices
- Get detailed recommendations and advice

### Scheduler
- Add tasks for watering, fertilizing, or pesticide application
- View tasks in a weekly calendar
- Mark tasks as completed
- Get reminders for upcoming tasks

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- Google Gemini AI
- date-fns

## Contributing

Feel free to submit issues and enhancement requests! 
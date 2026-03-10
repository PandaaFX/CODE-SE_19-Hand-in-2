# SE_19 Hand-in 2

This repository contains a simple web backend application built with Express and Node.js.

The project fulfills the Hand-in 2 requirements by differentiating between the roles of the web client and web server, and providing dynamic routing capabilities. It consists of the following backend routes:

- **Home (`/`)**: A static route that serves the static frontend content (from Hand-in 1) from the `public` directory.
- **Identity (`/whoami`)**: A route that intelligently handles both `GET` and `DELETE` requests.
- **Greeting (`/whoareyou` & `/whoareyou/:username`)**: A dynamic route that takes an optional parameter in the URL and returns a personalized greeting.
- **Redirect (`/code`)**: A route that redirects the user to the CODE University of Applied Sciences website.

## How to run

To run this backend locally, make sure you have [Node.js](https://nodejs.org) installed on your system.

1. Clone or download this repository:
   `git clone https://github.com/PandaaFX/CODE-SE_19-Hand-in-2.git`
2. Change into the project directory:
   `cd CODE-SE_19-Hand-in-2`
3. Install the required dependencies (like Express and Dotenv):
   `npm install`
4. Create a `.env` file in the root directory and specify the `SERVER_PORT` (e.g., `SERVER_PORT=8080`).
5. Start the server:
   `node server/index.js`

The server will be listening and accessible at `http://localhost:<SERVER_PORT>`.

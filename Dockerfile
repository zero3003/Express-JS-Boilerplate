# Use the official Node.js 20.11.0 image as base
FROM node:20.11.0-alpine

# Set the working directory in the container
WORKDIR /usr/src/app

# Install Chromium
RUN apk add --no-cache chromium

# Set environment variable to use Chromium instead of Chrome
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Set the --no-sandbox flag when running Chromium
ENV CHROME_NO_SANDBOX=1

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies
RUN npm install

# Install nodemon globally
RUN npm install -g nodemon

# Copy the application code to the container
COPY . .

# Expose the port on which the app will run
EXPOSE ${DEPLOY_PORT}

# Run the appropriate command based on the environment
CMD ["sh", "-c", "if [ \"$APP_ENV\" = \"production\" ]; then npm run build && npm start; else npm run dev; fi"]


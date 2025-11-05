FROM node:18

# Install required dependencies for PhantomJS (libssl1.1 replaced with libssl3) run
RUN apt-get update && apt-get install -y \
    libfontconfig1 \
    libfreetype6 \
    libjpeg62-turbo \
    libpng16-16 \
    libssl3 \
    libx11-6 \
    libxext6 \
    libxrender1 \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Set the working directory
WORKDIR /app

# Copy package files and install dependencies
COPY app/package*.json ./
RUN npm install --force

# Copy the rest of your application code
COPY app/ .

# Expose the application port
EXPOSE 3000

# Build the application
RUN npm run build

# Start the application
CMD ["npm", "run", "start:prod"]

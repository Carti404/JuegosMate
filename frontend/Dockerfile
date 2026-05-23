# Stage 1: Build CSS
FROM node:18-alpine AS builder
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including TailwindCSS devDependencies)
RUN npm ci

# Copy Tailwind configuration, styles, public files
COPY tailwind.config.js ./
COPY src/ ./src/
COPY public/ ./public/

# Compile Tailwind CSS
RUN npm run build:css

# Stage 2: Serve using Nginx
FROM nginx:alpine
COPY --from=builder /app/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

# Use an official Node runtime as the base image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Bundle app source
COPY . .

EXPOSE 3000
CMD ["npm", "start"]

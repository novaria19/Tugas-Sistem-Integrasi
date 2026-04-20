FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm cache clean --force
RUN npm install --verbose
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start"]

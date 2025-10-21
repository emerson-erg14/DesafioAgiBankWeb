FROM mcr.microsoft.com/playwright:v1.35.0-focal

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npx playwright install --with-deps

ENV NODE_ENV=test
ENV HEADLESS=true

CMD ["npm", "run", "test:test"]

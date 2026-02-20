# Backend (NestJS)

## Installation

```bash
npm install
```

## Running the app

Set your Google Maps API key before starting the server:

```bash
export GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
```

```bash
# development
npm run start:dev

# production mode
npm run start:prod
```

## Google Maps usage

Geocode an address:

```bash
curl "http://localhost:3000/maps/geocode?address=1600%20Amphitheatre%20Parkway,%20Mountain%20View,%20CA"
```

## Test

```bash
# unit tests
npm run test

# test coverage
npm run test:cov
```


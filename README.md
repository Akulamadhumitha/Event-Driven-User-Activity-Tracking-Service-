# Build an Event-Driven User Activity Tracking Service with RabbitMQ

## Overview

This project is a scalable **Event-Driven User Activity Tracking
System** built using Node.js and RabbitMQ.\
It demonstrates how modern backend systems handle user events
asynchronously using a message broker.

Instead of processing user activity directly within the API, events are
published to **RabbitMQ**, and a separate consumer service processes
them independently. This ensures better scalability, loose coupling, and
improved reliability.

------------------------------------------------------------------------

## How the System Works

### 1. Client Sends Activity

A client sends a POST request to:

POST /api/v1/activities

### 2. API Validates the Request

The API validates the request body using Joi to ensure: - userId
(string) - eventType (string) - timestamp (ISO date string) - payload
(object)

If valid, the API responds with 202 Accepted.

### 3. Event Published to RabbitMQ

The API publishes the event message to RabbitMQ.

### 4. Consumer Processes Event

The Consumer service: - Listens to the queue - Processes the activity
event - Logs or stores it via service logic

------------------------------------------------------------------------

## Complete Project Structure

```md
Event-Driven User Activity Tracking System/
│
├── api/
│   ├── controllers/
│   │   └── activityController.js
│   │
│   ├── routes/
│   │   └── activityRoutes.js
│   │
│   ├── services/
│   │   └── rabbitmq.js
│   │
│   ├── middlewares/
│   │
│   ├── node_modules/
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── Dockerfile
│
├── consumer/
│   ├── models/
│   │   └── activityModel.js
│   │
│   ├── services/
│   │   ├── activityProcessor.js
│   │   └── rabbitmq.js
│   │
│   ├── tests/
│   │   └── activityProcessor.test.js
│   │
│   ├── node_modules/
│   │
│   ├── worker.js
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md

```

------------------------------------------------------------------------

## Tech Stack

-   Node.js
-   Express.js
-   RabbitMQ
-   Docker & Docker Compose
-   Joi (Validation)
-   UUID
-   Jest (Testing)

------------------------------------------------------------------------

## Running the Project

### Install Dependencies

Run inside both api and consumer folders:

npm install

### Start with Docker

docker-compose up --build

### Test API Using Postman

POST http://localhost:3000/api/v1/activities

Sample Body:

```json
{
  "userId": "user-123",
  "eventType": "LOGIN",
  "timestamp": "2025-07-19T10:30:00.000Z",
  "payload": {
    "ip": "127.0.0.1",
    "device": "Chrome"
  }
}
```


------------------------------------------------------------------------

## RabbitMQ Dashboard

Access at:
http://localhost:15672

Default credentials:

Username: guest  
Password: guest

------------------------------------------------------------------------

## Key Concepts Demonstrated

-   Event-Driven Architecture
-   Producer--Consumer Pattern
-   Asynchronous Message Processing
-   Input Validation
-   Microservice-Style Design
-   Dockerized Services

------------------------------------------------------------------------

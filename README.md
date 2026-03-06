# Dockerized Node.js + MongoDB Application

## Project Overview

This project demonstrates how to build and run a **containerized backend application** using **Docker and Docker Compose**.

The application is a simple **Node.js REST API** that connects to a **MongoDB database**, allowing users to store and retrieve items.

This project showcases key **DevOps concepts** such as containerization, multi-container applications, Docker networking, and persistent storage.

---

# Architecture

```
User
 │
 ▼
Node.js Application (Express API)
 │
 ▼
MongoDB Database
```

Both services run inside **Docker containers** and communicate through the **Docker internal network**.

---

# Technologies Used

* Docker
* Docker Compose
* Node.js
* Express.js
* MongoDB
* Mongoose

---

# Project Structure

```
docker-node-mongo-app
│
├── docker-compose.yml
│
└── app
    ├── Dockerfile
    ├── package.json
    └── server.js
```

### docker-compose.yml

Defines and runs the multi-container application.

### Dockerfile

Builds the custom Node.js image.

### server.js

Node.js backend application.

### package.json

Defines Node.js dependencies.

---

# Features

* REST API built with **Express.js**
* MongoDB database integration
* Data persistence using Docker volumes
* Multi-container architecture using Docker Compose
* Simple API endpoints to store and retrieve data

---

# API Endpoints

## Test API

```
GET /
```

Response:

```
Node.js + MongoDB Docker App
```

---

## Add Item

```
POST /add
```

Example request:

```
curl -X POST localhost:3000/add \
-H "Content-Type: application/json" \
-d '{"name":"docker"}'
```

---

## Get Items

```
GET /items
```

Example request:

```
curl localhost:3000/items
```

Example response:

```
[
  {
    "name": "docker"
  }
]
```

---

# Setup Instructions

## 1 Clone the Repository

```
git clone https://github.com/yourusername/docker-node-mongo-app.git
cd docker-node-mongo-app
```

---

## 2 Start the Application

Build and start containers:

```
docker compose up --build
```

---

## 3 Verify Containers

```
docker ps
```

Expected containers:

```
node app container
mongodb container
```

---

## 4 Access the Application

Open browser:

```
http://localhost:3000
```

---

# Docker Concepts Demonstrated

This project demonstrates several important Docker concepts:

### Containerization

Application and database run in isolated containers.

### Dockerfile Image Builds

Custom Node.js image is created using a Dockerfile.

### Docker Compose

Used to define and run multiple containers together.

### Container Networking

The Node.js container connects to MongoDB using the service name:

```
mongodb://mongo:27017/mydb
```

Docker automatically creates internal DNS for services.

### Persistent Storage

MongoDB data is stored using a Docker volume:

```
mongo-data:/data/db
```

This ensures database data remains even if containers are restarted.

---

# Useful Commands

### Start containers

```
docker compose up
```

### Run in background

```
docker compose up -d
```

### Stop containers

```
docker compose down
```

### View logs

```
docker compose logs
```

### List running containers

```
docker ps
```

---

# DevOps Concepts Demonstrated

* Containerized application deployment
* Multi-container architecture
* Backend API container
* Database container
* Docker networking
* Persistent storage with volumes
* Infrastructure defined as code using Docker Compose

---

# Future Improvements

Possible improvements for this project:

* Add Nginx reverse proxy
* Implement Redis caching
* Add authentication system
* Add CI/CD pipeline using Jenkins or GitHub Actions
* Deploy the application to AWS

---

# Author

Chaitanya
DevOps & Linux Enthusiast


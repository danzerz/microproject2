# Microproject #2 - MEN Stack CRUD (Create Operation)

This project demonstrates a simple REST API built with **MongoDB**, **Express**, and **Node.js**.

## Features

- Connects to MongoDB Atlas cloud database
- Implements a Mongoose schema with validation
- Supports **CREATE** operation via POST request
- Uses environment variables to securely store the MongoDB connection string
- Nodemon enabled for development auto-restart

## Installation

1. Clone the repository
2. Run `npm install` to install dependencies
3. Create a `.env` file with the following variables:

4. Start the server:  
   `npm run dev`

## API Usage

- **POST** `/api/items` — Create a new item  
  Send JSON body with keys: `name`, `description`, `price`, `inStock`, `category`

## Author

Swaraj Dahal

# Shopping List Application

A full-stack shopping list application built with React, TypeScript, Express, and MongoDB. Users can add products to their shopping list, mark them as purchased, and delete items.

## Technologies Used

Frontend: React with TypeScript, Vite, Material-UI, Redux Toolkit, Axios
Backend: Express with TypeScript, MongoDB with Mongoose, Zod for validation

## Prerequisites

Before you begin, ensure you have the following installed on your computer:

Node.js version 18 or higher
MongoDB Community Server

## MongoDB Setup

Download and install MongoDB Community Server from the official MongoDB website. During installation, make sure to install MongoDB as a Windows Service so it starts automatically. The default connection string is mongodb://localhost:27017. After installation, verify MongoDB is running by checking the Windows Services or by opening MongoDB Compass.

## Installation

First, install dependencies for both the server and client. Open a terminal in the project root directory and run the following commands:

Navigate to the server directory and install dependencies:
cd server
npm install

Navigate to the client directory and install dependencies:
cd ../client
npm install

## Environment Configuration

Create a .env file in the server directory with the following content:

PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopping-list
NODE_ENV=development

## Running the Application

To start the backend server, navigate to the server directory and run:
cd server
npm run dev

The server will start on port 5000. Make sure MongoDB is running before starting the server.

To start the frontend development server, open a new terminal, navigate to the client directory, and run:
cd client
npm run dev

The frontend will start on port 3000 and will be accessible at http://localhost:3000

## Usage

Once both servers are running, open your browser and navigate to http://localhost:3000. You can add items to your shopping list by entering a product name and clicking the Add Item button. Click the checkbox next to an item to mark it as purchased, which will cross it out. Click the delete button to remove an item from your list.

## Project Structure

The project is organized as a monorepo with separate client and server directories. The server follows a clean architecture pattern with separate folders for routes, controllers, services, models, and middleware. The client uses Redux Toolkit for state management and Material-UI for the user interface.

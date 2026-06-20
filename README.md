## React Podcast Explorer

### Overview

React Podcast Explorer is a web application designed to help users discover and browse podcasts efficiently. The application retrieves podcast data from an external API and provides powerful tools for searching, sorting, filtering, and navigating podcast collections.

The project demonstrates modern React development practices, including component-based architecture, state management, API integration, and responsive user interface design.

# Project Goals
The primary objective of this project is to create an interactive podcast browsing experience that allows users to:

Search for podcasts by title

Filter podcasts by genre

Sort podcast results using different criteria

Browse large datasets through pagination

Maintain a consistent user experience across all interactions

## Key Features

# Podcast Search

Users can search for podcasts using keywords found in podcast titles. Results are updated dynamically to provide immediate feedback while browsing.

## Genre Filtering

Podcasts can be filtered according to genre, allowing users to quickly find content that matches their interests.

## Sorting Options

Users can organise podcast results by:

Newest Updated

Title A–Z

Title Z–A

## Pagination
Podcast results are divided into pages to improve performance and usability when working with large collections of data.

## State Synchronisation
Search, filter, sort, and pagination controls work together seamlessly. User selections remain active throughout navigation to ensure a smooth browsing experience.

## Error and Loading States
The application provides visual feedback during data retrieval and displays meaningful error messages when requests fail.

## Technologies Used
React

Vite

JavaScript (ES6+)

CSS3

HTML5

React Hooks

Fetch API

date-fns

## Application Structure
src/
├── components/
├── hooks/
├── state/
├── utils/
├── App.jsx
├── main.jsx
├── styles.css
└── data.js
The project follows a modular structure to improve maintainability and encourage component reusability.

## Data Source
Podcast data is retrieved from:

https://podcast-api.netlify.app

Genre information is mapped using the supplied genre dataset provided for the project.

## Installation
Clone the repository:

git clone <repository-url>
Move into the project directory:

cd react-podcast-explorer
Install dependencies:

npm install
Run the development server:

npm run dev
Open the application in your browser using the local development URL displayed in the terminal.

## This project demonstrates understanding of:

React component architecture

API integration

Search and filtering

Pagination implementation

User interface design

Responsive layouts

Error handling

Dark mode

Multi-genre filtering

## Author
David Bafana Ndlovu

Built using React and Vite.

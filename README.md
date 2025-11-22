## Prerequisites

In order to run and build the application, you need the following:
1. Node v23 or higher, npm 10 or higher, Angular CLI

## Installation
1. Clone the project repository.
```sh
git clone https://gitlab.cs.taltech.ee/maotto/iti0302-2025-backend.git
```

2. Navigate to the project directory.
```sh
cd /path/to/the/repository
```

3. Install the required dependencies using `npm`.
```sh
npm install
```
## Running the application
To run the application locally, use the following command. It will run on `http://localhost:4200`.
```sh
ng serve
```
## Building the application
To build the application, use the following command.
```sh
ng build
```
## Building and running the Docker image
Build the image.
```
docker build -t iti0302-frontend .
```
To run the image, use the following command.
```
docker run -p 3000:80 iti0302-frontend
```


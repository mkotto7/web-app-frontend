# iti0302-2025-frontend
## Project idea

Our idea for the project is an all-in-one app that can manage users, trainers, memberships, gym locations and bookings. Users can register an account and buy a membership tier. All tiers have different benefits and privileges such as joining a gym where you can "go", booking personal training sessions with a trainer or becoming a trainer.

The app can manage different gym locations and track how many members each gym has. Trainers can manage a specific schedule for themselves which users can use to book trainings. End goal is a fully functional app that centralizes gyms, users and trainers into one app.
## Introduction
For more information, check out our [backend repository](https://gitlab.cs.taltech.ee/maotto/iti0302-2025-backend).
## Prerequisites

In order to run and build the application, you need the following:
- Node v23 or higher
- npm 10 or higher
- Angular CLI

## Used technologies

* Spring Boot
* Angular
* Tailwind CSS
* Docker
* Docker Compose
* PostgreSQL
* Liquibase
* JPA
* Lombok
* Mapstruct

## Installation
1. Clone the project repository.
```sh
git clone https://gitlab.cs.taltech.ee/maotto/iti0302-2025-frontend.git
```

2. Navigate to the project directory.
```sh
cd iti0302-2025-frontend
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

## Docker container
To run the application in a Docker container, use the following command.
```sh
docker-compose up -d
```

# Secconia Backend

## Introduction

Welcome to Secconia, the realm where the gods are dicks, and balance is more important than having your coffee in the morning. Well, it would not be balanced if you did not have your coffee. Oh no. Anyway, the game has some really interesting lore which gives the universe life (literally), and there are many features to come, and you will likely become an insomniac before you are done with this project (loljk) (not really).

This file is pretty much your holy bible (or whatever holy book your religion has). Memorize it, cherish it, sleep with it - I don't care. The standards set here are pretty much set in stone. They are highly unlikely to change, unless Google does some shit which makes us change our standards, but at that point the rest of the world would have to do something too. If Google has any impact on this project, we have strayed too far...

## Project structure

The project follows a homebrewed mixture of different architectures (vertical slice (VS), clean architecture (CA) and domain driven design (DDD)). As a developer you do not really need to worry about this as the structure of the code is really ooga booga to follow. If you really want to know more about each, I'll provide links so you can read more.

## Container

This folder contains all of the inverisfy dependency injection modules. The documentation for inversify can be found [here](https://www.npmjs.com/package/inversify).

## Core

The core of the application is where each domain lives (like accounts, characters, settlements etc). The term "domain" is used as a general term and a specific term, which should probably be changed. Within core, "Account" is a domain, but it has its own domain objects as well. It should probably be renamed to business layer or something like that.

Each "slice" in the core folder contains 2 "layers": application and domain.
The application layer contains use cases, interfaces for mappers and repositories, and data transfer objects (DTOs). This is where all of the application logic of the feature is contained.
The domain layer contains all of the entities of the application, and it is where the business logic is contained.

In terms of layers, the domain should contain no references to any node modules or implementations. It can happen, but the used module should be stable and not change often. The application layer can directly rely on the domain layer but not know anything about the infrastructure layer (discussed later). "Use cases" inject those implementations using inversify.

Each layer also has its own exceptions file. This is where all related exceptions are declared, to avoid using an entire file for one error declaration.

### Domain layer

#### Value Objects

Value objects are one or more properties on an entity or aggregate. They are identified by their signature and the contents of the properties rather than a unique identifier. "UsernameVo" is an example of a value object on an Account Aggregate. It contains the validation logic specific to that property, like it cannot be less than 2 characters or more than 32 and must be a string.

The base value object can be located in the shared folder and it provides some common methods that all value objects require.

#### Entities

Entities contain the core behaviour and data of models like Accounts, Characters, Monsters etc. They are identified by a unique id which is assigned to them once they have been saved on the database. The entities also validate themselves on creation, and when taken from the database to ensure that data is always valid. As a simplified example, if a user wants to change the username on their account, there would be a "setUsername" method on the account entity, and it would validate the username and return a result if it was successful or not.

#### Aggregates

Aggregates are similar to entities but they can have entities and aggregates as properties (entity types do not count) and are identified by a unique id. For example, an Account Aggregate can have an array of Command Log Entities as a property. Currently, aggregates do not have specific behaviour but eventually they will have domain events which will be consumed by other domains.

The way to decide if something is an aggregate or not is if it will have entities/other aggregates as properties. If it is a simple structure like a log or a cooldown, its not likely to be an aggregate. However, more complicated objects like accounts, characters, and settlements are aggregates.

### Application layer

The application layer is where all of the application logic takes place. This layer is similar to the controllers in MVC, where it brings everything together.

#### Data Transfer Objects (DTOs)

Data Transfer Objects are essentially "contracts" between the server and the client where the client expects to be able to send one object to the server, and receive another in response. They represent internal objects in the system but are decoupled so that the clients relying on the API are unaffected by any internal changes.

DTOs have their own mapping. While the mapping from a data model to an entity may change for each driver, the mapping from an entity to a DTO is always the same. There is no reason to duplicate the logic for each driver (drivers are discussed later).

#### Interfaces

The interface folder within each application layer contains a mapper and repository for that domain (eg IAccountMapper). Every driver (mongo, prisma etc) must implement those mappers and respositories so that when you want to switch between them its as easy as changing the dependency injection.

#### Subscribers

Eventually, this should be changed to be using aggregates rather than an actual event listener. Subscribers listen for events internally (like account deletion) and perform operations where the result isn't cared about by the client. E.g., when a users account is deleted it deletes their action logs but does the client need to know about this?

#### Use Cases

Use cases are where everything is brought together. They can be anything which use the "create, read, update, and delete" verbs. E.g., "CreateAccountUseCase".

Most use cases differ in implementation, but they generally follow the same flow.

1. Declare an interface above the use case implementation that extends the IUseCase interface
2. Follow the naming standard like "CreateAccountUseCase"
3. Implement the "execute" method of the interface
   1. Map the data from the DTO to the Entity
      1. Validate the data using value objects
   2. Use the repository to check if a similar entity already exists
   3. Save the new entity to the database
      1. Assign the entity the newly generated ID
   4. Map the entity to the response model
   5. (Optional) Create an action
   6. (Optional) Create a deferred operation
   7. Return a success result

## Infrastructure (AKA Infra)

The infrastructure layer is where all of the implementations live that aren't directly related to a specific domain.

### Drivers

Drivers are devices that allow for connections to external services like databases or APIs and handle the requests and responses to those services.

For example, a database driver would contain the mappers and repositories responsible for handling the queries and responses.

Repositories are an abstraction on top of whatever connection handler is being used. For databases like MySQL, this would be a prisma ORM. The interface allows for implementations like findOne, findMany, deleteOne, save etc.

Mappers convert the response model from the databse to its respective domain entity. The validation for that conversion is also done at this step to ensure that the data is always valid. However, at the moment there is no handler in place for when the data from the database is invalid.

### Network

The network allows the application to communicate with the internet using REST and a websocket.

Each controller uses decorators from a package called "Inversify Express Utils" found [here](https://www.npmjs.com/package/inversify-express-utils).

This implementation uses an error strategy called "Problem Details" which is documented [here](https://datatracker.ietf.org/doc/html/rfc7807).

### Plugins

Plugins are essentially abstractions for external modules used. This means that the implementation of it can change (so long as the results are the same) and anything that relies on it wouldn't know anything about the change.

## Shared

The shared folder contains all resources that are shared between the different layers in the application.

Each layer has its own "shared" folder which is used in other layers. For example, the core layer has common value objects used throughout the application.

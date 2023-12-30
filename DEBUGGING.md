Just general notes for debugging the application.

Inversify:

- TypeError: Cannot read properties of undefined (reading 'name')
  This means you have imported the entry point of the application (./src/client.ts) before importing the container.
  The container has not been intialized yet, and initializing the client before it will return that error.

- Circular Dep: check the module where the dependency is being bound and see that it is not already being used
  somewhere else (you could have misspelled it like and used Account instead of Action)

TypeScript:

- Folders outside ./src cannot use @domain etc imports
  This is because you have not added the folder in the "include" options on tsconfig.

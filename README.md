# PeopleHub

A people management app built with ASP.NET Core, Entity Framework Core, SQL Server, and React. Manage a directory of people through a responsive interface and a REST-style API.

## Features

- Add people with a first name, last name, and age.
- Edit a person in the form or cancel an edit.
- Delete individual people or select multiple rows for deletion.
- Check or uncheck all rows and see a loading indicator while the directory loads.
- Validate names and age on the backend.

## Tech stack

| Layer | Technology |
| --- | --- |
| Backend | C#, ASP.NET Core, .NET 10 |
| Data | Entity Framework Core 9, SQL Server |
| Frontend | React, Vite, Bootstrap, Axios |

## Project structure

```text
AIReactPeopleBackend.sln
AIReactPeopleBackend.Data/
  AIReactPeopleBackendDataContext.cs  EF Core context and People DbSet
  Person.cs                          Person entity
  PersonRepository.cs                Database operations
  Migrations/                        EF Core migrations
AIReactPeopleBackend.Web/
  Controllers/                       People API controller
  Models/                            Request models
  ClientApp/                         React and Vite application
  Program.cs                         Web application startup
  appsettings.json                   Default configuration
```

## Getting started

### Prerequisites

- .NET 10 SDK
- Node.js and npm
- SQL Server or SQL Server Express
- EF Core CLI version 9.0.14

### 1. Configure the database

The existing `ConnectionStrings:ConStr` setting in `AIReactPeopleBackend.Web/appsettings.json` points to local SQL Server Express using Windows authentication.

If your SQL Server instance differs, override the value in `AIReactPeopleBackend.Web/appsettings.local.json` or set the `ConnectionStrings__ConStr` environment variable. The local settings file is ignored by Git. Keep credentials out of source control.

### 2. Apply the migration

Run these commands from the solution directory. Install the EF CLI if it is not already available.

```powershell
dotnet tool install --global dotnet-ef --version 9.0.14
dotnet ef database update --project AIReactPeopleBackend.Data --startup-project AIReactPeopleBackend.Web
```

The migration creates the `People` table with `Id`, `FirstName`, `LastName`, and `Age` columns.

### 3. Install and run

```powershell
npm --prefix AIReactPeopleBackend.Web/ClientApp ci
dotnet run --project AIReactPeopleBackend.Web
```

Open **http://localhost:3000**. The development web project starts Vite automatically. The current project launch profile uses **http://localhost:5233** for the backend, and Vite proxies `/api` requests to that address.

In Visual Studio, set `AIReactPeopleBackend.Web` as the startup project and select its project launch profile.

## API endpoints

| Method | Endpoint | Request body |
| --- | --- | --- |
| GET | `/api/people` | None |
| POST | `/api/people/add` | Person fields |
| POST | `/api/people/edit/{id}` | Person fields |
| POST | `/api/people/delete/{id}` | None |
| POST | `/api/people/delete-all` | Object containing `ids` |

Example person body

```json
{
  "firstName": "Jamie",
  "lastName": "Morgan",
  "age": 28
}
```

Example bulk delete body

```json
{ "ids": [1, 2] }
```

## Build and publish

```powershell
dotnet build AIReactPeopleBackend.sln
npm --prefix AIReactPeopleBackend.Web/ClientApp run build
dotnet publish AIReactPeopleBackend.Web -c Release
```

Publishing builds the React client and includes its output in `wwwroot`. Apply the EF Core migration to the target database before running the published application.

## Troubleshooting

- **People do not load** — Verify SQL Server is running, the connection string points to the correct instance, and the migration has been applied.
- **Port 3000 is in use** — Stop any other Vite instance before starting the web project.
- **`dotnet ef` is unavailable** — Install the EF CLI version shown above and reopen the terminal if needed.
- **Frontend dependencies are missing** — Run the `npm ci` command from the setup instructions.

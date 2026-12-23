# PeopleHub

A C# ASP.NET Core API and React directory for adding, editing, and deleting people. The data project contains the EF Core SQL Server context, entity, repository, and migration. The web project contains the API and Vite client.

## Run locally

1. Install the .NET 10 SDK, Node.js, and SQL Server or SQL Server Express.
2. Set `ConnectionStrings:ConStr` in `AIReactPeopleBackend.Web/appsettings.local.json` for your SQL Server instance. The default in `appsettings.json` uses local SQL Express with Windows authentication. You can also set the `ConnectionStrings__ConStr` environment variable. Avoid committing credentials.
3. From the solution directory, install the EF CLI if needed with `dotnet tool install --global dotnet-ef --version 9.0.14`, then create the database table with the migration.

   ```powershell
   dotnet ef database update --project AIReactPeopleBackend.Data --startup-project AIReactPeopleBackend.Web
   ```

4. Install client dependencies and start the web project.

   ```powershell
   npm --prefix AIReactPeopleBackend.Web/ClientApp install
   dotnet run --project AIReactPeopleBackend.Web
   ```

Open http://localhost:3000 for the Vite client. The development web project starts Vite automatically and the client proxies `/api` to http://localhost:5233. To run Vite separately, set `DisableSpaDevServer=true` in the web project's environment and run `npm --prefix AIReactPeopleBackend.Web/ClientApp run dev`.

## API

| Method | Path | Body |
| --- | --- | --- |
| GET | `/api/people` | None |
| POST | `/api/people/add` | `{"firstName":"Jamie","lastName":"Morgan","age":28}` |
| POST | `/api/people/edit/{id}` | Same person fields |
| POST | `/api/people/delete/{id}` | None |
| POST | `/api/people/delete-all` | `{"ids":[1,2]}` |

For deployment, `dotnet publish AIReactPeopleBackend.Web -c Release` builds the client and includes it in `wwwroot`. Apply the migration to the target database before serving requests.

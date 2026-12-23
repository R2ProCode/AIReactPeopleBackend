using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace AIReactPeopleBackend.Data;

public class AIReactPeopleBackendDataContextFactory : IDesignTimeDbContextFactory<AIReactPeopleBackendDataContext>
{
    public AIReactPeopleBackendDataContext CreateDbContext(string[] args)
    {
        var currentDirectory = Directory.GetCurrentDirectory();
        var webDirectory = new[]
        {
            currentDirectory,
            Path.Combine(currentDirectory, "AIReactPeopleBackend.Web"),
            Path.Combine(currentDirectory, "..", "AIReactPeopleBackend.Web")
        }.FirstOrDefault(path => File.Exists(Path.Combine(path, "appsettings.json")))
            ?? throw new DirectoryNotFoundException("Could not locate the web project's appsettings.json.");

        var config = new ConfigurationBuilder()
           .SetBasePath(Path.GetFullPath(webDirectory))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        var connectionString = Environment.GetEnvironmentVariable("ConnectionStrings__ConStr")
            ?? config.GetConnectionString("ConStr")
            ?? throw new InvalidOperationException("Connection string ConStr is missing.");
        return new AIReactPeopleBackendDataContext(connectionString);
    }
}

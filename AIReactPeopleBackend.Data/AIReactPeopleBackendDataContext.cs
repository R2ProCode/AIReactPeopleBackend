using Microsoft.EntityFrameworkCore;

namespace AIReactPeopleBackend.Data;

public class AIReactPeopleBackendDataContext : DbContext
{
    public DbSet<Person> People { get; set; }

    private readonly string _connectionString;

    public AIReactPeopleBackendDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}

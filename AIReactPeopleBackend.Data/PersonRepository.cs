using Microsoft.EntityFrameworkCore;

namespace AIReactPeopleBackend.Data;

public class PersonRepository
{
    private readonly string _connectionString;

    public PersonRepository(string connectionString)
    {
        _connectionString = connectionString;
    }

    public async Task<List<Person>> GetAllAsync()
    {
        await using var context = new AIReactPeopleBackendDataContext(_connectionString);
        return await context.People.AsNoTracking().OrderBy(p => p.Id).ToListAsync();
    }

    public async Task<Person> AddAsync(Person person)
    {
        await using var context = new AIReactPeopleBackendDataContext(_connectionString);
        var entity = new Person { FirstName = person.FirstName.Trim(), LastName = person.LastName.Trim(), Age = person.Age };
        context.People.Add(entity);
        await context.SaveChangesAsync();
        return entity;
    }

    public async Task<Person> EditAsync(int id, Person person)
    {
        await using var context = new AIReactPeopleBackendDataContext(_connectionString);
        var entity = await context.People.FindAsync(id);
        if (entity == null) return null;
        entity.FirstName = person.FirstName.Trim();
        entity.LastName = person.LastName.Trim();
        entity.Age = person.Age;
        await context.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        await using var context = new AIReactPeopleBackendDataContext(_connectionString);
        var entity = await context.People.FindAsync(id);
        if (entity == null) return false;
        context.People.Remove(entity);
        await context.SaveChangesAsync();
        return true;
    }

    public async Task<int> DeleteManyAsync(List<int> ids)
    {
        await using var context = new AIReactPeopleBackendDataContext(_connectionString);
        return await context.People.Where(p => ids.Contains(p.Id)).ExecuteDeleteAsync();
    }
}

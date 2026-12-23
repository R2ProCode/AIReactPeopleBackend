using AIReactPeopleBackend.Data;
using AIReactPeopleBackend.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace AIReactPeopleBackend.Web.Controllers;

[ApiController]
[Route("api/people")]
public class PeopleController : ControllerBase
{
    private readonly PersonRepository _repository;

    public PeopleController(IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("ConStr")
            ?? throw new InvalidOperationException("Connection string ConStr is missing.");
        _repository = new PersonRepository(connectionString);
    }

    [HttpGet]
    public async Task<ActionResult<List<Person>>> Get() => Ok(await _repository.GetAllAsync());

    [Route("add")]
    [HttpPost]
    public async Task<ActionResult<Person>> Add(Person person) => Ok(await _repository.AddAsync(person));

    [Route("edit/{id:int}")]
    [HttpPost]
    public async Task<ActionResult<Person>> Edit(int id, Person person)
    {
        var updated = await _repository.EditAsync(id, person);
        return updated == null ? NotFound() : Ok(updated);
    }

    [Route("delete/{id:int}")]
    [HttpPost]
    public async Task<IActionResult> Delete(int id) => await _repository.DeleteAsync(id) ? NoContent() : NotFound();

    [Route("delete-all")]
    [HttpPost]
    public async Task<IActionResult> DeleteAll(DeletePersonViewModel model)
    {
        var count = await _repository.DeleteManyAsync(model.Ids.Distinct().ToList());
        return Ok(new { count });
    }
}

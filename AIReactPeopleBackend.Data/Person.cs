using System.ComponentModel.DataAnnotations;

namespace AIReactPeopleBackend.Data;

public class Person
{
    public int Id { get; set; }

    [Required, StringLength(100)]
    public string FirstName { get; set; }

    [Required, StringLength(100)]
    public string LastName { get; set; }

    [Range(0, 150)]
    public int Age { get; set; }
}

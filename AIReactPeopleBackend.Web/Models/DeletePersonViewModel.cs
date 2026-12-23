using System.ComponentModel.DataAnnotations;

namespace AIReactPeopleBackend.Web.Models;

public class DeletePersonViewModel
{
    [Required]
    public List<int> Ids { get; set; }
}

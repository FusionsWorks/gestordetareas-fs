using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly TaskRepository _repo = new TaskRepository();

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(_repo.GetAll());
    }

    [HttpPost]
    public IActionResult Post([FromBody] TaskItem task)
    {
    return Ok(_repo.Add(task));
    }

    [HttpPut("{id}")]
    public IActionResult Toggle(int id)
    {
    _repo.Toggle(id);
    return Ok();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
{
    _repo.Delete(id);
    return Ok();
}

[HttpPut("edit/{id}")]
public IActionResult Edit(int id, TaskItem updatedTask)
{
    _repo.Edit(id, updatedTask);
    return Ok();
}
}
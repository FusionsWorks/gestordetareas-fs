using System.Collections.Generic;

public class TaskRepository
{
    private static List<TaskItem> tasks = new List<TaskItem>();
    private static int nextId = 1;

    public List<TaskItem> GetAll() => tasks;

    public TaskItem Add(TaskItem task)
    {
    task.Id = nextId++;
    task.IsCompleted = false;

    tasks.Add(task);
    return task;
    }
   public void Toggle(int id)
   {
    var task = tasks.Find(t => t.Id == id);
    if (task != null)
    {
        task.IsCompleted = !task.IsCompleted;
    }
    }
    public void Delete(int id)
    {
    var task = tasks.Find(t => t.Id == id);
    if (task != null)
    {
        tasks.Remove(task);
    }
    }
    public void Edit(int id, TaskItem updatedTask)
    {
    var task = tasks.Find(t => t.Id == id);
    if (task != null)
    {
        task.Title = updatedTask.Title;
    }
}
}
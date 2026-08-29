/* lista de comandos 
# Adding a new task
task-cli add "Buy groceries"
# Output: Task added successfully (ID: 1)

# Updating and deleting tasks
task-cli update 1 "Buy groceries and cook dinner"
task-cli delete 1

# Marking a task as in progress or done
task-cli mark-in-progress 1
task-cli mark-done 1

# Listing all tasks
task-cli list

# Listing tasks by status
task-cli list done
task-cli list todo
task-cli list in-progress
*/

const tarea = [
    {
    id: 1,
    descripcion: "tarea",
    estado: "pendiente",
    createdat: new Date(),
    updatedat: new Date(),
    completedat: null,
    deletedat: null,
    },
    {
        id: 2,
        descripcion: "tarea 2",
        estado: "pendiente",
        createdat: new Date(),
        updatedat: new Date(),
        completedat: null,
        deletedat: null,
    }
];


function parseCommand(input) {
  if (!input) return null;

  const parts = input.trim().split(/\s+/);
  const command = parts[0];
  const args = parts.slice(1);

  switch (command) {
    case "add":
      return {
        command: "add",
        description: args.join(" ")
      };

    case "update":
      return {
        command: "update",
        id: Number(args[0]),
        description: args.slice(1).join(" ")
      };

    case "delete":
      return { command: "delete", id: Number(args[0]) };

    case "mark-in-progress":
      return { command: "mark-in-progress", id: Number(args[0]) };

    case "mark-done":
      return { command: "mark-done", id: Number(args[0]) };

    case "list":
      return { command: "list", status: args[0] };

    default:
      console.log("Unknown command.");
      return null;
  }
}

function addTask(description) {
  const newTask = {
    id: ++nextId,
    description,
    status: "todo",
    createdAt: new Date()
  };
  tasks.push(newTask);
  console.log(`Task added successfully (ID: ${newTask.id})`);
}


function updateTask(id, description) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  task.description = description;
  console.log(`Task updated successfully.`);
}


function deleteTask(id) {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  tasks.splice(index, 1);
  console.log(`Task deleted successfully.`);
}


function markTaskInProgress(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  task.status = "in-progress";
  console.log(`Task marked as in progress.`);
}


function markTaskDone(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }
  task.status = "done";
  console.log(`Task marked as done.`);
}


function listTasks(status) {
  const filtered = status
    ? tasks.filter(t => t.status === status)
    : tasks;

  if (filtered.length === 0) {
    console.log(`No ${status || "tasks"} found.`);
    return;
  }

  filtered.forEach(t => {
    console.log(`${t.id}. [${t.status}] ${t.description}`);
  });
}


async function main() {
  console.log("Task CLI is running.");

  while (true) {
    const input = await getUserInput("\ntask-cli> ");

    if (input.toLowerCase() === "exit") {
      console.log("Goodbye!");
      break;
    }

    const parsed = parseCommand(input);
    if (!parsed) continue;

    switch (parsed.command) {
      case "add":
        if (parsed.description) {
          addTask(parsed.description);
        } else {
          console.log("Please provide a description.");
        }
        break;

      case "update":
        if (parsed.id && parsed.description) {
          updateTask(parsed.id, parsed.description);
        } else {
          console.log("Usage: update <id> <description>");
        }
        break;

      case "delete":
        if (parsed.id) {
          deleteTask(parsed.id);
        } else {
          console.log("Usage: delete <id>");
        }
        break;

      case "mark-in-progress":
        if (parsed.id) {
          markTaskInProgress(parsed.id);
        } else {
          console.log("Usage: mark-in-progress <id>");
        }
        break;

      case "mark-done":
        if (parsed.id) {
          markTaskDone(parsed.id);
        } else {
          console.log("Usage: mark-done <id>");
        }
        break;

      case "list":
        listTasks(parsed.status);
        break;
    }
  }
}

main();

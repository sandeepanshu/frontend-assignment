import { ChevronDown } from "lucide-react";

const tasks = [
  { id: 1, subject: "Sample", type: "To Do", assignedTo: "Ravi Kumar", dueDate: "13 Nov 2018", status: "Not Started" },
  { id: 2, subject: "Sample", type: "To Do", assignedTo: "Anand Pai", dueDate: "16 Nov 2018", status: "Not Started" },
  { id: 3, subject: "Sample", type: "To Do", assignedTo: "Jayaram Ramesh", dueDate: "12 Dec 2018", status: "Not Started" },
  { id: 4, subject: "Sample", type: "To Do", assignedTo: "Allan Gomez", dueDate: "20 Dec 2018", status: "Not Started" },
];

const TaskList = () => {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Task List</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2.5 px-2 font-medium text-muted-foreground w-10">#</th>
              <th className="text-left py-2.5 px-2 font-medium text-muted-foreground">Subject</th>
              <th className="text-left py-2.5 px-2 font-medium text-muted-foreground">Type</th>
              <th className="text-left py-2.5 px-2 font-medium text-muted-foreground">Assigned to</th>
              <th className="text-left py-2.5 px-2 font-medium text-muted-foreground">Due Date</th>
              <th className="text-left py-2.5 px-2 font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  Status <ChevronDown className="w-3 h-3" />
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors">
                <td className="py-3 px-2 text-muted-foreground">{task.id}</td>
                <td className="py-3 px-2">
                  <a href="#" className="text-link hover:underline">{task.subject}</a>
                </td>
                <td className="py-3 px-2 text-foreground">{task.type}</td>
                <td className="py-3 px-2 text-foreground">{task.assignedTo}</td>
                <td className="py-3 px-2 text-foreground">{task.dueDate}</td>
                <td className="py-3 px-2 text-foreground">{task.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end pt-1">
        <button className="inline-flex items-center gap-1 text-sm text-warning font-medium hover:underline">
          View More <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default TaskList;

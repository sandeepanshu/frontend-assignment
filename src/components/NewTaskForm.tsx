import { CalendarDays, ChevronDown } from "lucide-react";

const NewTaskForm = () => {
  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold text-foreground">New Task</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        {/* Task Type */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Task Type<span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <select className="w-full h-10 px-3 pr-10 rounded border border-border bg-card text-foreground text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-ring">
              <option value=""></option>
              <option value="todo">To Do</option>
              <option value="call">Call</option>
              <option value="email">Email</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">Subject</label>
          <input
            type="text"
            className="w-full h-10 px-3 rounded border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Assigned to */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Assigned to<span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <select className="w-full h-10 px-3 pr-10 rounded border border-border bg-card text-foreground text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-ring">
              <option value=""></option>
              <option value="ravi">Ravi Kumar</option>
              <option value="anand">Anand Pai</option>
              <option value="jayaram">Jayaram Ramesh</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-1.5 row-span-2">
          <label className="text-sm font-medium text-foreground">Details</label>
          <textarea
            className="w-full h-[120px] px-3 py-2 rounded border border-border bg-card text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Start Date & End Date */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Start Date</label>
            <div className="relative">
              <input
                type="text"
                defaultValue="13 Nov 2018"
                className="w-full h-10 px-3 pr-10 rounded border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                readOnly
              />
              <CalendarDays className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warning pointer-events-none" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">End Date</label>
            <div className="relative">
              <input
                type="text"
                defaultValue="23 Nov 2018"
                className="w-full h-10 px-3 pr-10 rounded border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                readOnly
              />
              <CalendarDays className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warning pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Remind On */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">Remind On</label>
          <div className="relative">
            <input
              type="text"
              defaultValue="13 Nov 2018"
              className="w-full h-10 px-3 pr-10 rounded border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              readOnly
            />
            <CalendarDays className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warning pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-2">
        <button className="px-6 py-2 rounded border border-border bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors">
          Cancel
        </button>
        <button className="px-6 py-2 rounded border-2 border-warning text-warning text-sm font-medium hover:bg-warning/10 transition-colors">
          Apply
        </button>
      </div>
    </div>
  );
};

export default NewTaskForm;

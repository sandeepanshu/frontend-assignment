import { useState } from "react";
import StatusPath from "@/components/StatusPath";
import NewTaskForm from "@/components/NewTaskForm";
import TaskList from "@/components/TaskList";
import ActivityTimeline from "@/components/ActivityTimeline";

const mainTabs = ["ACTIVITY", "INFORMATION"] as const;
const subTabs = ["Log Calls", "Tasks", "Event", "Make Note", "Add Attachment", "Activity Set", "Custom Field"] as const;

const Index = () => {
  const [activeMainTab, setActiveMainTab] = useState<string>("ACTIVITY");
  const [activeSubTab, setActiveSubTab] = useState<string>("Tasks");

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Status Path */}
        <StatusPath />

        {/* Main Tabs */}
        <div className="border-b border-border">
          <div className="flex gap-6">
            {mainTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveMainTab(tab)}
                className={`
                  pb-2.5 text-sm font-medium transition-colors relative
                  ${activeMainTab === tab
                    ? "text-warning"
                    : "text-muted-foreground hover:text-foreground"
                  }
                `}
              >
                {tab}
                {activeMainTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-warning" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Sub Tabs */}
            <div className="bg-card rounded-lg border border-border">
              <div className="flex flex-wrap gap-1 p-3 border-b border-border">
                {subTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveSubTab(tab)}
                    className={`
                      px-3 py-1.5 text-sm rounded transition-colors
                      ${activeSubTab === tab
                        ? "border border-foreground text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }
                    `}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Form */}
              <div className="p-5">
                <NewTaskForm />
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Task List */}
            <div className="bg-card rounded-lg border border-border p-5">
              <TaskList />
            </div>
          </div>

          {/* Right Panel - Timeline */}
          <div className="lg:col-span-1">
            <ActivityTimeline />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

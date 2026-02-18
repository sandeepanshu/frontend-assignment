import { Phone, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";

type ActivityType = "call" | "done" | "alert";

interface ActivityItem {
  id: number;
  title: string;
  description: string;
  contactName: string;
  date: string;
  time: string;
  type: ActivityType;
}

const activities: ActivityItem[] = [
  { id: 1, title: "Informed Product Features", description: "You contacted with", contactName: "Charles Gomez", date: "13 Nov 2018.", time: "05:49 AM", type: "call" },
  { id: 2, title: "Send Product Brochure", description: "You added a To DO task with", contactName: "Arun Var..", date: "10 Nov 2018.", time: "06:49 PM", type: "done" },
  { id: 3, title: "Send Product Brochure", description: "You added a To DO task with", contactName: "Arun Var..", date: "10 Nov 2018.", time: "06:49 PM", type: "alert" },
  { id: 4, title: "Informed Product Features", description: "You contacted with", contactName: "Charles Gomez", date: "13 Nov 2018.", time: "05:49 AM", type: "call" },
  { id: 5, title: "Send Product Brochure", description: "You added a To DO task with", contactName: "Arun Var..", date: "10 Nov 2018.", time: "06:49 PM", type: "done" },
];

const iconMap: Record<ActivityType, React.ReactNode> = {
  call: <Phone className="w-4 h-4" />,
  done: <CheckCircle className="w-4 h-4" />,
  alert: <AlertCircle className="w-4 h-4" />,
};

const iconColorMap: Record<ActivityType, string> = {
  call: "bg-primary/10 text-primary border-primary/30",
  done: "bg-success/10 text-success border-success/30",
  alert: "bg-destructive/10 text-destructive border-destructive/30",
};

const ActivityTimeline = () => {
  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="relative">
        <select className="w-full h-10 px-3 pr-10 rounded border border-border bg-card text-foreground text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-ring">
          <option>Filter by date</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>All time</option>
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      </div>

      {/* Timeline */}
      <div className="relative space-y-0">
        {activities.map((activity, index) => (
          <div key={activity.id} className="relative">
            {/* Connector line */}
            {index < activities.length - 1 && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full h-6 flex flex-col items-center justify-center z-0">
                <div className="w-0.5 h-1.5 bg-timeline rounded-full" />
                <div className="w-1.5 h-1.5 bg-timeline rounded-full my-0.5" />
                <div className="w-0.5 h-1.5 bg-timeline rounded-full" />
              </div>
            )}

            {/* Card */}
            <div className="bg-card border border-border rounded-lg p-4 relative z-10">
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border ${iconColorMap[activity.type]}`}>
                  {iconMap[activity.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-foreground">{activity.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {activity.description}{" "}
                    <a href="#" className="text-link hover:underline">{activity.contactName}</a>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {activity.date}&nbsp;&nbsp;{activity.time}
                  </p>
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <ChevronDown className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
              </div>
            </div>

            {/* Spacer for connector */}
            {index < activities.length - 1 && <div className="h-6" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;

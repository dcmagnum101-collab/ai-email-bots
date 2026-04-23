import { Activity, Bot, Mail, CheckCircle2, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground mt-2">
          Monitor your AI email bots and recent activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass p-6 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-primary/10 text-primary rounded-lg">
            <Bot size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Active Bots</p>
            <p className="text-2xl font-bold">3</p>
          </div>
        </div>
        <div className="glass p-6 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-accent/10 text-accent rounded-lg">
            <Mail size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Emails Processed</p>
            <p className="text-2xl font-bold">1,284</p>
          </div>
        </div>
        <div className="glass p-6 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-green-500/10 text-green-500 rounded-lg">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
            <p className="text-2xl font-bold">99.2%</p>
          </div>
        </div>
      </div>

      {/* Recent Activity Log */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-xl font-semibold">Recent Activity</h3>
        </div>
        <div className="divide-y divide-border">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                {i % 2 === 0 ? (
                  <Clock className="text-yellow-500" size={20} />
                ) : (
                  <CheckCircle2 className="text-green-500" size={20} />
                )}
                <div>
                  <p className="font-medium">Support Request from john@example.com</p>
                  <p className="text-sm text-muted-foreground">Handled by Customer Support Bot</p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                {i * 15} mins ago
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

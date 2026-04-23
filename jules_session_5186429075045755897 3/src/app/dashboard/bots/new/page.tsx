import { Save, Wand2 } from "lucide-react";

export default function NewBotPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Create New AI Bot</h2>
        <p className="text-muted-foreground mt-2">
          Configure how your bot behaves, its persona, and its triggers.
        </p>
      </div>

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="glass p-6 rounded-xl space-y-4 border border-border">
          <h3 className="text-xl font-semibold border-b border-border pb-2">1. Basic Information</h3>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Bot Name</label>
            <input 
              type="text" 
              placeholder="e.g., Customer Support Agent" 
              className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Select Email Connection</label>
            <select className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="">Select an account...</option>
              <option value="1">hello@acmecorp.com (Google)</option>
              <option value="2">support@acmecorp.com (Microsoft)</option>
            </select>
          </div>
        </div>

        {/* Persona & Knowledge */}
        <div className="glass p-6 rounded-xl space-y-4 border border-border">
          <h3 className="text-xl font-semibold border-b border-border pb-2 flex items-center justify-between">
            <span>2. Persona & Intelligence</span>
            <Wand2 className="text-accent" size={20} />
          </h3>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">System Prompt</label>
            <textarea 
              rows={4}
              placeholder="You are a helpful customer support agent for Acme Corp..." 
              className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <p className="text-xs text-muted-foreground">Define the base instructions and behavior for the AI.</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Objective</label>
            <input 
              type="text" 
              placeholder="e.g., Resolve customer issues quickly and politely" 
              className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Tone</label>
            <select className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Professional & Courteous</option>
              <option>Friendly & Casual</option>
              <option>Direct & Concise</option>
              <option>Empathetic & Supportive</option>
            </select>
          </div>

           <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Business Knowledge Base (Optional)</label>
            <textarea 
              rows={3}
              placeholder="Paste FAQs, pricing data, or context here..." 
              className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>
        </div>

        {/* Triggers & Rules */}
        <div className="glass p-6 rounded-xl space-y-4 border border-border">
          <h3 className="text-xl font-semibold border-b border-border pb-2">3. Rules & Triggers</h3>
          
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Require Human Approval</p>
              <p className="text-sm text-muted-foreground">Drafts will be saved, but not sent until you approve them.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Trigger Condition</label>
            <select className="w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option>Respond to ALL unread emails</option>
              <option>Only respond if subject contains specific words</option>
              <option>Only respond to specific senders</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-4">
          <button className="px-6 py-2 rounded-lg font-medium border border-border hover:bg-muted transition-colors">
            Cancel
          </button>
          <button className="px-6 py-2 rounded-lg font-medium bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2 transition-colors">
            <Save size={20} />
            Save Configuration
          </button>
        </div>

      </div>
    </div>
  );
}

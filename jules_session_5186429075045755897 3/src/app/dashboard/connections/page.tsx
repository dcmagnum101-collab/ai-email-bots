import Link from "next/link";
import { MailPlus, CheckCircle2, AlertCircle } from "lucide-react";

export default function ConnectionsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Email Connections</h2>
          <p className="text-muted-foreground mt-2">
            Connect your email accounts to allow AI bots to read and respond.
          </p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
          <MailPlus size={20} />
          <span>Add Connection</span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Mock Connected Account */}
        <div className="glass p-6 rounded-xl border border-border relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4">
            <span className="flex items-center gap-1.5 text-xs font-medium text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full">
              <CheckCircle2 size={14} />
              Connected
            </span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden">
              {/* Google G Logo SVG mock */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Google Workspace</h3>
              <p className="text-sm text-muted-foreground">hello@acmecorp.com</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 border border-border hover:bg-muted py-2 rounded-lg text-sm font-medium transition-colors">
              Configure Bots
            </button>
            <button className="flex-1 border border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 py-2 rounded-lg text-sm font-medium transition-colors">
              Disconnect
            </button>
          </div>
        </div>

        {/* Mock Disconnected/Expired Account */}
        <div className="glass p-6 rounded-xl border border-destructive/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="flex items-center gap-1.5 text-xs font-medium text-destructive bg-destructive/10 px-2.5 py-1 rounded-full">
              <AlertCircle size={14} />
              Re-auth Required
            </span>
          </div>
          <div className="flex items-center gap-4 mb-6 opacity-75">
             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden">
              {/* Outlook Logo SVG mock */}
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 4.5l10.5-2v19l-10.5-2.5v-14.5z" fill="#0078D4"/>
                  <path d="M11.5 2.5h11.5v19h-11.5v-19z" fill="#28A8EA"/>
               </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Microsoft 365</h3>
              <p className="text-sm text-muted-foreground">support@acmecorp.com</p>
            </div>
          </div>
          
          <Link href="/api/oauth?provider=microsoft" className="block w-full">
            <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg text-sm font-medium transition-colors">
              Reconnect Account
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

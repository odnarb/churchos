import { Link } from "react-router";
import { ArrowLeft, Store, Puzzle } from "lucide-react";

const previews = [
  { name: "Child Check-in", desc: "Secure check-in for Kids Ministry." },
  { name: "Online Giving", desc: "Tithes, recurring gifts, designated funds." },
  { name: "Sermon Hosting", desc: "Audio, video, and notes archive." },
  { name: "Group Messaging", desc: "Lightweight chat for teams and small groups." },
  { name: "Mobile Volunteer App", desc: "Native app for serving teams." },
  { name: "Pastoral CRM", desc: "Expanded shepherding records and workflows." },
];

export function Marketplace() {
  return (
    <div className="space-y-6">
      <Link to="/administration" className="inline-flex items-center gap-1 text-sm text-[#4B5563] hover:text-[#2F2F2F]">
        <ArrowLeft className="w-4 h-4" /> Administration
      </Link>

      <header className="bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center">
        <div className="inline-flex w-12 h-12 items-center justify-center rounded-2xl bg-[#E8F0FB] text-[#3A7BC8] mb-3">
          <Store className="w-6 h-6" />
        </div>
        <h1>Marketplace — Coming soon</h1>
        <p className="mt-2 text-[#4B5563] max-w-xl mx-auto">
          ChurchOS grows through plugins, not core bloat. The marketplace will let your church add exactly the capabilities you need — and nothing you don't.
        </p>
      </header>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <Puzzle className="w-4 h-4 text-[#4B5563]" />
          <h2>What's planned</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {previews.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl border border-dashed border-[#E5E7EB] p-5">
              <div className="flex items-center justify-between">
                <h3>{p.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#EEF1F4] text-[#4B5563]">Soon</span>
              </div>
              <p className="mt-2 text-sm text-[#4B5563]">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

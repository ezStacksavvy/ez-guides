import { useEffect, useState } from "react";

export default function MeetingNotesGuide() {
  const checklistItems = [
    "Sign up for tl;dv or Fathom (or both!)",
    "Connect your calendar(s)",
    "Link video conferencing platform",
    "Enable auto-join settings",
    "Configure AI summary preferences",
    "Set up notifications (email/Slack)",
    "Customize summary template",
    "Connect CRM (optional)",
    "Run a test meeting",
    "Review first AI summary",
    "Adjust settings based on quality",
    "Share setup with team (optional)",
  ];

  const [checked, setChecked] = useState(() => {
    try {
      const raw = localStorage.getItem("meetingNotesChecklist");
      return raw ? JSON.parse(raw) : new Array(checklistItems.length).fill(false);
    } catch {
      return new Array(checklistItems.length).fill(false);
    }
  });

  useEffect(() => {
    localStorage.setItem("meetingNotesChecklist", JSON.stringify(checked));
  }, [checked]);

  useEffect(() => {
    // Add small fade-in animation for .card elements
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".guide-card").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleCheck = (index) => {
    setChecked((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const printGuide = () => window.print();

  return (
    <div className="prose prose-slate dark:prose-invert max-w-none meeting-guide" style={{ fontFamily: "'Work Sans', Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial" }}>
      <style>{`.meeting-guide h2, .meeting-guide h3, .meeting-guide h4 { font-family: 'Playfair Display', serif; } .animate-fade-in-up{opacity:0; transform:translateY(10px); animation: fadeInUp 0.6s forwards;} @keyframes fadeInUp{to{opacity:1; transform:none}}`}</style>
      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <div className="flex items-center gap-4">
          <div className="text-4xl">🎙️✨</div>
          <div>
            <h2 className="!m-0">Automated Meeting Notes</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">Complete Setup Guide for tl;dv & Fathom</p>
          </div>
          <div className="ml-auto">
            <button
              onClick={printGuide}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:opacity-95"
            >
              Print
            </button>
          </div>
        </div>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>🛑 Stop Missing Important Details</h2>
        <p>You can't listen, take notes, and participate fully in meetings at the same time. Important details slip through the cracks, action items get forgotten, and you're left scrambling to remember what was discussed.</p>
        <p><strong>The solution?</strong> AI-powered meeting assistants that automatically record, transcribe, and summarize your meetings with zero effort on your part.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg border bg-slate-50 dark:bg-slate-800">
            <div className="text-2xl">🤖</div>
            <h4 className="mt-2">Auto-Join Meetings</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">Joins Google Meet, Zoom, and Teams automatically</p>
          </div>
          <div className="p-4 rounded-lg border bg-slate-50 dark:bg-slate-800">
            <div className="text-2xl">📝</div>
            <h4 className="mt-2">Real-Time Transcription</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">Accurate transcriptions as the meeting happens</p>
          </div>
        </div>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>🔧 Best Tools: tl;dv vs Fathom</h2>
        <p>Both tools are excellent and offer free plans. Here's a short comparison to help you choose.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg border bg-slate-50 dark:bg-slate-800">
            <h3 className="text-lg font-semibold">tl;dv</h3>
            <ul className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              <li>Unlimited recordings & transcriptions</li>
              <li>AI summaries with GPT-4</li>
              <li>Clip creation & highlights</li>
            </ul>
          </div>

          <div className="p-4 rounded-lg border bg-slate-50 dark:bg-slate-800">
            <h3 className="text-lg font-semibold">Fathom</h3>
            <ul className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              <li>Unlimited recordings & AI summaries</li>
              <li>Auto-generated action items</li>
              <li>Clean, minimalist interface</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900">
          <strong>My Recommendation:</strong> Start with <strong>Fathom</strong> if you want simplicity and clean UI. Choose <strong>tl;dv</strong> if you need advanced clip sharing and CRM features.
        </div>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>⚙️ Complete Setup: tl;dv</h2>

        <div className="space-y-4">
          <div>
            <h4>Sign Up & Connect Calendar</h4>
            <ol className="list-decimal ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Go to <strong>tl;dv.io</strong> and sign up with your Google or Microsoft account</li>
              <li>Grant calendar access so tl;dv can see your upcoming meetings</li>
              <li>Connect your video conferencing platform (Zoom, Google Meet, or Teams)</li>
            </ol>
          </div>

          <div>
            <h4>Configure Auto-Join Settings</h4>
            <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Enable "Auto-join meetings"</li>
              <li>Set which calendars to monitor</li>
              <li>Choose whether to join internal/external meetings</li>
            </ul>
          </div>

          <div>
            <h4>Customize AI Summary Settings</h4>
            <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Summary Style: Detailed or Concise</li>
              <li>Enable automatic action item extraction</li>
            </ul>
          </div>

          <div>
            <h4>Test Your Setup</h4>
            <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Create a 5-minute meeting with yourself</li>
              <li>Verify bot joins automatically</li>
              <li>Check if summary arrives within 2 minutes</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900">
          <strong>You're All Set!</strong> tl;dv will now automatically join your meetings, record them, and send AI summaries with action items.
        </div>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>⚙️ Complete Setup: Fathom</h2>

        <div className="space-y-4">
          <div>
            <h4>Create Account & Connect Calendar</h4>
            <ol className="list-decimal ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Visit <strong>fathom.video</strong> and sign up</li>
              <li>Connect your Google or Outlook calendar</li>
              <li>Install Fathom desktop app (recommended) or use web version</li>
            </ol>
          </div>

          <div>
            <h4>Enable Auto-Recording</h4>
            <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>"Automatically join and record meetings"</li>
              <li>Select meeting platforms (Zoom, Meet, Teams)</li>
              <li>Choose "Record all" or "Ask to record"</li>
            </ul>
          </div>

          <div>
            <h4>Configure AI Features</h4>
            <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Summary Format: Select your preferred template</li>
              <li>Enable auto-extraction of action items</li>
              <li>Custom prompts: add your own AI instructions</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900">
          <strong>Setup Complete!</strong> Fathom will now handle all your meeting notes automatically.
        </div>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>💡 Pro Tips & Best Practices</h2>

        <h3 className="mt-4">🎯 Maximize AI Accuracy</h3>
        <div className="mt-2 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900">
          <h4>Speak Action Items Clearly</h4>
          <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
            <li>"[Name] will [action] by [date]"</li>
            <li>"Action item: [task]"</li>
            <li>"Follow up on [topic] next week"</li>
            <li>"I'll send the report by Friday"</li>
          </ul>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
          <h4>Review & Edit Summaries</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300">The first week, review AI summaries to verify accuracy of action items and adjust settings based on quality.</p>
        </div>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>✅ Quick Start Checklist</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">Click items as you complete them:</p>

        <ul className="checklist mt-4">
          {checklistItems.map((item, i) => (
            <li
              key={item}
              onClick={() => toggleCheck(i)}
              className={`p-3 mb-2 rounded-lg border cursor-pointer flex items-center gap-3 ${checked[i] ? 'checked bg-slate-100 dark:bg-slate-800 line-through opacity-70' : 'bg-white dark:bg-slate-900'}`}
            >
              <span className="text-lg">{checked[i] ? '✓' : '☐'}</span>
              <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>🔧 Troubleshooting Common Issues</h2>

        <h3 className="mt-4">Bot Didn't Join Meeting</h3>
        <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Check if meeting was on connected calendar</li>
          <li>Verify auto-join is enabled in settings</li>
          <li>Ensure meeting link was in calendar invite</li>
          <li>Check if you manually disabled recording for that meeting</li>
          <li>Restart the desktop app or browser</li>
        </ul>

        <h3 className="mt-4">Poor Transcription Quality</h3>
        <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Use headset mic instead of computer mic</li>
          <li>Reduce background noise</li>
          <li>Speak clearly and at moderate pace</li>
          <li>Check language settings match meeting language</li>
        </ul>
      </div>

      <div className="guide-card bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 mb-6">
        <h2>📚 Additional Resources</h2>

        <h3 className="mt-2">Official Links</h3>
        <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
          <li><a href="https://tldv.io" target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400">tldv.io</a></li>
          <li><a href="https://fathom.video" target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400">fathom.video</a></li>
        </ul>

        <h3 className="mt-4">Alternative Tools to Consider</h3>
        <ul className="ml-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Otter.ai: Excellent for in-person meetings with mobile recording</li>
          <li>Fireflies.ai: Great CRM integrations, analytics dashboard</li>
          <li>Grain: Best for coaching and deal reviews</li>
          <li>Read.ai: Meeting analytics and engagement scores</li>
        </ul>

        <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900">
          <strong>Final Thoughts:</strong> The best meeting tool is the one you'll actually use consistently. Pick one, set it up, and let AI handle the note-taking while you focus on meaningful conversations and decisive action.
        </div>
      </div>
    </div>
  );
}

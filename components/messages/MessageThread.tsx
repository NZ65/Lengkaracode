import type { Message } from "@/types";

interface MessageThreadProps {
  messages: Message[];
  currentUserId: string;
  clientId?: string | null;
  clientName?: string | null;
}

function formatMessageTime(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function MessageThread({ messages, currentUserId, clientId, clientName }: MessageThreadProps) {
  if (!messages.length) {
    return (
      <div className="rounded-3xl border border-dashed border-space-200 bg-space-50/70 p-6 text-center text-sm text-slate-500">
        Belum ada pesan. Mulai percakapan untuk update, revisi, atau kebutuhan project.
      </div>
    );
  }

  return (
    <div className="grid max-h-[520px] gap-4 overflow-y-auto pr-2">
      {messages.map((message) => {
        const isMine = message.sender_id === currentUserId;
        const isClient = clientId ? message.sender_id === clientId : false;
        const senderLabel = isMine ? "Kamu" : isClient ? clientName || "Client" : "Admin";

        return (
          <div key={message.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-[1.4rem] px-4 py-3 shadow-sm ${
                isMine ? "bg-space-500 text-white" : "border border-white/80 bg-white text-slate-700"
              }`}
            >
              <div className={`mb-1 flex items-center justify-between gap-3 text-[11px] font-black uppercase tracking-[0.16em] ${isMine ? "text-white/70" : "text-space-500"}`}>
                <span>{senderLabel}</span>
                <span>{formatMessageTime(message.created_at)}</span>
              </div>
              <p className="whitespace-pre-line text-sm leading-6">{message.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

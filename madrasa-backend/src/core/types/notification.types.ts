// The shape every notification channel must accept, regardless of HOW it actually sends things
export interface NotificationPayload {
  to: string;           // email address, phone number, or device token — generic by design
  subject?: string;      // only meaningful for email; optional so SMS/push can ignore it
  message: string;       // plain-text fallback body, used by every channel
  html?: string;         // optional rich content, used only by channels that support it (email)
}

// THE INTERFACE — this is the "abstract class" requirement.
// Every concrete sender (Email, SMS, Push) must implement exactly this one method.
// The rest of the app only ever calls .send() — it never knows which class it's talking to.
export interface NotificationSender {
  send(payload: NotificationPayload): Promise<void>;
}

// The set of channels the factory knows how to produce — add new values here as you add senders
export type NotificationChannel = "email" | "sms" | "push";
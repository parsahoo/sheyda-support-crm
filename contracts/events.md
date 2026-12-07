# رویدادهای زنده (Realtime events)

**انتقال:**

| فضا | کاربر | auth |
|---|---|---|
| Socket.IO namespace `/staff` | کارکنان | کوکی `sid` |
| Socket.IO namespace `/public` | مشتری | `sessionId` چت |

**قواعد payload:**
- payload شیء JSON است.
- زمان‌ها ISO 8601 در UTC هستند.
- هر رویداد فیلد `eventId` دارد که برای حذف تکراری‌ها در کلاینت به کار می‌رود.

## `/staff`

| رویداد | گیرنده (room) | payload | نیاز |
|---|---|---|---|
| `queue.updated` | `role:agent` | `{ conversationId, change: "created"\|"taken"\|"resolved"\|"priority", summary: ConversationSummary }` | FR-QUEUE-01 |
| `conversation.message` | `conversation:<id>` | `Message` | FR-CONV-01 |
| `conversation.assigned` | `user:<id>` | `{ conversationId }` | §۱۵ PRD |
| `ticket.updated` | `customer:<id>` | `{ ticketId, flamingoItemId, status: FlamingoStatus }` | FR-FLM-05 |
| `call.ringing` | `user:<id>` | `{ callId, conversationId, customerPreview: { name, maskedPhone, subscription, lastTxn, lastCallAt } }` | FR-CALL-01 |
| `call.answered` | `user:<id>` | `{ callId, answeredAt }` | FR-CALL-02 |
| `call.ended` | `user:<id>` | `{ callId, endReason, endedAt }` | FR-CALL-03 |
| `presence.changed` | `role:team_lead` | `{ userId, status: AgentStatus, since }` | FR-LEAD-02 |
| `lead.attention` | `role:team_lead` | `{ items: AttentionItem[] }` | FR-LEAD-01 |
| `incident.changed` | همه | `{ incidentId, status, category }` | FR-LEAD-03 |
| `ai.suggestion` | `conversation:<id>` | `{ suggestionId, kind, text, sourceKbItemId, confidence }` | FR-AI-01 |
| `ai.killSwitch` | همه | `{ enabled }` | FR-AI-08 |
| `session.rolesChanged` | `user:<id>` | `{ roles }` | FR-ADMIN-02 |

## `/public`

| رویداد | payload | نیاز |
|---|---|---|
| `chat.message` | `{ id, author: "bot"\|"agent", authorFirstName, body, createdAt, tool?: { kind: "tracking_code"\|"otp"\|"gift_code" } }` | FR-BOT-02 |
| `chat.handoff` | `{ waitMinutes }` | FR-BOT-08 |
| `chat.ended` | `{ askResolved: true }` | FR-HC-05 |

**قاعدهٔ امنیتی:** سرور هیچ `Message` با `isInternal = true` را در `/public` ارسال نمی‌کند. تست قراردادی `contracts.public-no-internal.spec.ts` این قاعده را بررسی می‌کند.

## رویدادهای مرکز تلفن (`TelephonyAdapter`)

**ورودی‌ها:**
- `call.ringing { callId, from, agentExt }`
- `call.answered`
- `call.ended { endReason }`
- `call.recording_ready { url }` (ن۲)

**فرمان‌های خروجی:**
- `answer`
- `decline`
- `mute`
- `hold`
- `transfer(toExt)`
- `hangup`
- `originate(toE164, agentExt)`
- `setReady(agentExt, ready: boolean)`، برای FR-CALL-04

پیاده‌سازی `live` پیش‌فرض Asterisk 18 با ARI است (D-23).

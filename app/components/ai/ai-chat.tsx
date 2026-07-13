"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Box, Button, Stack, TextField } from "@mui/material";
import { Tag } from "@/app/components/ui/tag";
import { matchAnswer } from "@/lib/data/ai-chat";
import { AI } from "@/lib/data/ai";
import type { Role } from "@/lib/types";

export type AiChatProps = {
  role: Role;
};

type ChatMessage = {
  id: number;
  text: string;
  who: "user" | "bot";
};

const BOT_REPLY_DELAY_MS = 350;

const LEADER_GREETING =
  "Hi! I'm your Titan AI assistant. Ask me about your team's performance, objectives, or activity. Try a suggestion below.";
const EMPLOYEE_GREETING =
  "Hi! I'm your Titan AI assistant. I can answer questions about your own performance and objectives. Try a suggestion below.";

/**
 * Mocked chat assistant. Port of prototype `Views.ai` chat markup +
 * `ViewsWire.ai` wiring (views-ai.js): role-scoped canned answers, a fake
 * ~350ms "thinking" delay before the bot reply, and log autoscroll.
 */
export function AiChat({ role }: AiChatProps) {
  const isLeader = role === "leader";
  const canned = isLeader ? AI.chatCanned : AI.employeeChatCanned;
  const fallback = isLeader ? AI.chatFallback : AI.employeeChatFallback;
  const suggestions = isLeader ? AI.chatSuggestions : AI.employeeChatSuggestions;
  const greeting = isLeader ? LEADER_GREETING : EMPLOYEE_GREETING;

  const idRef = useRef(0);
  const nextId = () => {
    idRef.current += 1;
    return idRef.current;
  };

  // id 0 is reserved for the initial greeting so the lazy initializer never
  // has to read/write idRef during render (see react-hooks/refs).
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 0, text: greeting, who: "bot" },
  ]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages]);

  const send = (question?: string) => {
    const text = (question ?? input).trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: nextId(), text, who: "user" }]);
    setInput("");
    window.setTimeout(() => {
      const reply = matchAnswer(text, canned, fallback);
      setMessages((prev) => [...prev, { id: nextId(), text: reply, who: "bot" }]);
    }, BOT_REPLY_DELAY_MS);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send();
  };

  return (
    <Stack sx={{ height: 440 }}>
      <Box
        ref={logRef}
        sx={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          p: 0.5,
        }}
      >
        {messages.map((message) => (
          <Box
            key={message.id}
            sx={{
              maxWidth: "78%",
              alignSelf: message.who === "user" ? "flex-end" : "flex-start",
              px: 1.75,
              py: 1.25,
              borderRadius: "14px",
              whiteSpace: "pre-wrap",
              fontSize: 15,
              lineHeight: 1.4,
              ...(message.who === "user"
                ? {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    borderBottomRightRadius: "4px",
                  }
                : {
                    bgcolor: "brand.surface2",
                    border: "1px solid",
                    borderColor: "divider",
                    borderBottomLeftRadius: "4px",
                  }),
            }}
          >
            {message.text}
          </Box>
        ))}
      </Box>

      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, my: 1.5 }}>
        {suggestions.map((question) => (
          <Tag key={question} onClick={() => send(question)}>
            {question}
          </Tag>
        ))}
      </Stack>

      <Stack component="form" onSubmit={handleSubmit} direction="row" spacing={1}>
        <TextField
          fullWidth
          size="small"
          placeholder="Ask something…"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <Button type="submit" variant="contained">
          Send
        </Button>
      </Stack>
    </Stack>
  );
}

export default AiChat;

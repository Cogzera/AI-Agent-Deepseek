import { useEffect, useRef, useState } from "react";
import { FaCheckCircle, FaClock, FaPlug, FaQrcode, FaUnlink } from "react-icons/fa";

type Status = "loading" | "connected" | "disconnected" | "connecting";

type EventEntry = {
  time: number;
  type: string;
  message: string;
  meta?: Record<string, unknown>;
};

const MAX_LOCAL_EVENTS = 40;

const statusInfo: Record<Status, { label: string; hint: string }> = {
  connected: {
    label: "Conectado",
    hint: "Bot respondendo normalmente."
  },
  connecting: {
    label: "Gerando QR code",
    hint: "Abra o aplicativo e escaneie o código gerado."
  },
  loading: {
    label: "Carregando",
    hint: "Verificando sessão do WhatsApp."
  },
  disconnected: {
    label: "Desconectado",
    hint: "Clique em conectar para gerar um novo QR code."
  }
};

const formatClock = (value: number) =>
  new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

const pickDetails = (entry: EventEntry) => {
  if (!entry.meta) return null;
  if (typeof entry.meta.error === "string") return entry.meta.error;
  if (typeof entry.meta.reason === "string") return entry.meta.reason;
  if (typeof entry.meta.message === "string") return entry.meta.message;
  return null;
};

export default function WhatsappConfig() {
  const [status, setStatus] = useState<Status>("loading");
  const [hasQr, setHasQr] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [events, setEvents] = useState<EventEntry[]>([]);
  const [showEvents, setShowEvents] = useState(false);

  const lastEventRef = useRef<number | null>(null);
  const pollRef = useRef<number | null>(null);

  const botApiUrl =
    import.meta.env.VITE_BOT_API_URL || "https://bot-muzza-production-85df.up.railway.app";

  const mergeEvents = (incoming: EventEntry[], append = true) => {
    if (!incoming?.length) {
      if (!append) {
        setEvents([]);
        lastEventRef.current = null;
      }
      return;
    }

    const map = new Map<string, EventEntry>();
    const base = append ? events.slice() : [];

    [...base, ...incoming].forEach((entry) => {
      if (!entry || typeof entry.time !== "number") return;
      const key = `${entry.time}-${entry.message}`;
      map.set(key, entry);
    });

    const merged = Array.from(map.values()).sort((a, b) => a.time - b.time);
    if (merged.length > MAX_LOCAL_EVENTS) {
      merged.splice(0, merged.length - MAX_LOCAL_EVENTS);
    }

    setEvents(merged);
    if (merged.length) {
      lastEventRef.current = merged[merged.length - 1].time;
    }
  };

  const fetchStatus = async (withLoader = false) => {
    if (withLoader) setStatus("loading");

    try {
      const resp = await fetch(`${botApiUrl}/api/whatsapp/status`);
      const data = await resp.json();

      const nextStatus: Status = data.connected
        ? "connected"
        : data.initializing || data.hasQr
        ? "connecting"
        : "disconnected";

      setStatus(nextStatus);
      setHasQr(Boolean(data.hasQr));

      if (Array.isArray(data.recentEvents)) {
        mergeEvents(data.recentEvents, true);
      }
    } catch {
      if (!withLoader) setStatus("disconnected");
    }
  };

  const fetchEvents = async (append: boolean) => {
    try {
      const since = append && lastEventRef.current ? `?since=${lastEventRef.current}` : "";
      const resp = await fetch(`${botApiUrl}/api/whatsapp/events${since}`);
      const data = await resp.json();
      const incoming = Array.isArray(data.events) ? data.events : [];
      mergeEvents(incoming, append);
    } catch {
      /* ignore polling errors */
    }
  };

  useEffect(() => {
    fetchStatus(true);
    fetchEvents(false);

    pollRef.current = window.setInterval(() => {
      fetchStatus();
      fetchEvents(true);
    }, 5000);

    return () => {
      if (pollRef.current) window.clearInterval(pollRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connectWhatsapp = async () => {
    setShowQr(true);
    setFeedback("");
    setStatus("connecting");

    const requestQr = async () => {
      try {
        const resp = await fetch(`${botApiUrl}/api/whatsapp/qrcode`);
        const data = await resp.json();

        if (data.qrCode) {
          setQrCode(data.qrCode);
          setFeedback("Escaneie o código no aplicativo WhatsApp em até dois minutos.");
          fetchEvents(true);
          return true;
        }

        if (data.message) setFeedback(String(data.message));
        return false;
      } catch {
        setFeedback("Não foi possível gerar o QR code. Tente novamente.");
        return false;
      }
    };

    const success = await requestQr();
    if (success) return;

    let attempts = 0;
    const maxAttempts = 15;
    const timer = window.setInterval(async () => {
      attempts += 1;
      const done = await requestQr();
      if (done) {
        window.clearInterval(timer);
      } else if (attempts >= maxAttempts) {
        window.clearInterval(timer);
        setFeedback("Tempo esgotado para gerar o QR. Clique em conectar novamente.");
        setQrCode(null);
      }
    }, 2000);
  };

  const disconnect = async () => {
    setFeedback("");
    setStatus("loading");
    try {
      const resp = await fetch(`${botApiUrl}/api/whatsapp/logout`, { method: "POST" });
      if (resp.ok) {
        setFeedback("Sessão encerrada. Um novo QR será gerado em instantes.");
        setStatus("disconnected");
        setQrCode(null);
        setShowQr(false);
        fetchEvents(true);
      } else {
        setFeedback("Não foi possível desconectar. Tente novamente.");
      }
    } catch {
      setFeedback("Erro ao desconectar. Confira a conexão do bot.");
    }
  };

  const info = statusInfo[status];
  const statusIcon =
    status === "connected" ? (
      <FaCheckCircle className="text-green-500" />
    ) : status === "connecting" ? (
      <FaQrcode className="text-yellow-500" />
    ) : (
      <FaPlug className="text-slate-500" />
    );

  const lastEvent = events.length ? events[events.length - 1] : null;
  const lastEventText = lastEvent ? `${lastEvent.message}` : "Nenhum evento recente.";

  return (
    <div className="section-card mx-auto mt-6 w-full max-w-2xl space-y-6">
      <header className="status-summary">
        <div className="status-row">
          <span className="status-icon">{statusIcon}</span>
          <div>
            <h2 className="status-title">{info.label}</h2>
            <p className="status-hint">{info.hint}</p>
          </div>
        </div>

        <div className="status-last">
          <FaClock />
          <p>{lastEventText}</p>
        </div>
      </header>

      {hasQr && status !== "connected" && (
        <div className="status-alert">
          Há um QR code ativo aguardando leitura. Abra o app e escaneie antes que expire.
        </div>
      )}

      <div className="status-actions">
        {status === "connected" ? (
          <button className="btn-outline" onClick={disconnect}>
            <FaUnlink /> Desconectar
          </button>
        ) : (
          <button className="btn-accent" onClick={connectWhatsapp}>
            <FaPlug /> Conectar ao WhatsApp
          </button>
        )}
        <button className="btn-ghost" onClick={() => fetchStatus(true)}>
          Atualizar status
        </button>
      </div>

      {feedback && <div className="status-badge">{feedback}</div>}

      <div className="events-wrapper">
        <button
          className="events-toggle"
          onClick={() => setShowEvents((open) => !open)}
          type="button"
        >
          Histórico de eventos
          <span>{showEvents ? "Ocultar" : "Ver"}</span>
        </button>
        {showEvents && (
          <div className="events-panel">
            {events.length === 0 ? (
              <p className="events-empty">Nenhum evento registrado até agora.</p>
            ) : (
              <ul className="events-list">
                {[...events].reverse().map((entry) => (
                  <li key={`${entry.time}-${entry.message}`} className={`events-item ${entry.type}`}>
                    <span className="events-clock">{formatClock(entry.time)}</span>
                    <span className="events-text">
                      {entry.message}
                      {pickDetails(entry) ? (
                        <span className="events-meta"> — {pickDetails(entry)}</span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {showQr && qrCode && (
        <div className="qr-overlay" role="dialog" aria-modal="true">
          <div className="qr-modal">
            <button
              className="qr-close"
              onClick={() => setShowQr(false)}
              aria-label="Fechar"
              type="button"
            >
              x
            </button>
            <FaQrcode className="qr-icon" />
            <p className="qr-title">Escaneie o QR code com o aplicativo WhatsApp</p>
            <img src={qrCode} alt="QR code do WhatsApp" className="qr-image" />
            <span className="qr-help">
              App &gt; Menu &gt; Aparelhos conectados &gt; Conectar aparelho
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

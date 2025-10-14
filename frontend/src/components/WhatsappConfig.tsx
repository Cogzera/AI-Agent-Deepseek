import { useEffect, useRef, useState } from "react";
import { FaCheckCircle, FaPlug, FaQrcode, FaUnlink } from "react-icons/fa";

type Status = "loading" | "connected" | "disconnected" | "connecting";

type EventEntry = {
  time: number;
  type: string;
  message: string;
  meta?: Record<string, unknown>;
};

const MAX_LOCAL_EVENTS = 50;

const statusCopy: Record<Status, { label: string; helper: string }> = {
  connected: {
    label: "Conectado",
    helper: "Bot respondendo normalmente"
  },
  connecting: {
    label: "Gerando QR code",
    helper: "Aguarde o aplicativo ler o codigo"
  },
  loading: {
    label: "Carregando",
    helper: "Verificando estado do cliente"
  },
  disconnected: {
    label: "Desconectado",
    helper: "Clique em conectar para gerar um novo QR code"
  }
};

const formatClock = (value: number) =>
  new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

const resolveMeta = (entry: EventEntry): string | null => {
  if (!entry.meta) {
    return null;
  }

  if (typeof entry.meta.error === "string") {
    return entry.meta.error;
  }

  if (typeof entry.meta.reason === "string") {
    return entry.meta.reason;
  }

  if (typeof entry.meta.message === "string") {
    return entry.meta.message;
  }

  return null;
};

export default function WhatsappConfig() {
  const [status, setStatus] = useState<Status>("loading");
  const [initializing, setInitializing] = useState(false);
  const [hasQr, setHasQr] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [events, setEvents] = useState<EventEntry[]>([]);

  const lastEventRef = useRef<number | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const botApiUrl =
    import.meta.env.VITE_BOT_API_URL || "https://bot-muzza-production-85df.up.railway.app";

  const mergeEvents = (incoming: EventEntry[], append = true) => {
    if (!Array.isArray(incoming) || incoming.length === 0) {
      if (!append) {
        setEvents([]);
        lastEventRef.current = null;
      }
      return;
    }

    let merged: EventEntry[] = [];

    setEvents((prev) => {
      const base = append ? prev.slice() : [];
      const map = new Map<string, EventEntry>();

      [...base, ...incoming].forEach((entry) => {
        if (!entry || typeof entry.time !== "number") {
          return;
        }
        const key = `${entry.time}-${entry.message}`;
        map.set(key, entry);
      });

      merged = Array.from(map.values()).sort((a, b) => a.time - b.time);
      if (merged.length > MAX_LOCAL_EVENTS) {
        merged.splice(0, merged.length - MAX_LOCAL_EVENTS);
      }

      return merged;
    });

    if (merged.length) {
      lastEventRef.current = merged[merged.length - 1].time;
    }
  };

  const loadStatus = async (showLoader = false) => {
    if (showLoader) {
      setStatus("loading");
    }

    try {
      const resp = await fetch(`${botApiUrl}/api/whatsapp/status`);
      const data = await resp.json();

      const next: Status = data.connected
        ? "connected"
        : data.initializing || data.hasQr
        ? "connecting"
        : "disconnected";

      setStatus(next);
      setInitializing(Boolean(data.initializing));
      setHasQr(Boolean(data.hasQr));

      if (Array.isArray(data.recentEvents) && data.recentEvents.length) {
        mergeEvents(data.recentEvents, true);
      }
    } catch (error) {
      if (!showLoader) {
        setStatus("disconnected");
      }
    }
  };

  const loadEvents = async (append: boolean) => {
    try {
      const since = append && lastEventRef.current ? `?since=${lastEventRef.current}` : "";
      const resp = await fetch(`${botApiUrl}/api/whatsapp/events${since}`);
      const data = await resp.json();
      const incoming = Array.isArray(data.events) ? data.events : [];

      if (!incoming.length) {
        if (!append) {
          mergeEvents([], false);
        }
        return;
      }

      mergeEvents(incoming, append);
    } catch (error) {
      // Ignorar erros pontuais de polling
    }
  };

  useEffect(() => {
    loadStatus(true);
    loadEvents(false);

    pollRef.current = setInterval(() => {
      loadStatus();
      loadEvents(true);
    }, 5000);

    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connectWhatsapp = async () => {
    setShowQr(true);
    setFeedback("");
    setStatus("connecting");

    const fetchQrCode = async () => {
      try {
        const resp = await fetch(`${botApiUrl}/api/whatsapp/qrcode`);
        const data = await resp.json();

        if (data.qrCode) {
          setQrCode(data.qrCode);
          setFeedback("Escaneie o codigo no aplicativo em ate dois minutos.");
          loadEvents(true);
          return true;
        }

        if (data.message) {
          setFeedback(String(data.message));
        }
        return false;
      } catch (error) {
        setFeedback("Falha ao solicitar QR code. Tente novamente.");
        return false;
      }
    };

    const success = await fetchQrCode();
    if (success) {
      return;
    }

    let attempts = 0;
    const maxAttempts = 15;
    const interval = setInterval(async () => {
      attempts += 1;
      const done = await fetchQrCode();
      if (done) {
        clearInterval(interval);
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
        setFeedback("Timeout ao gerar QR code. Toque em conectar novamente.");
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
        setFeedback("Sessao desconectada. Um novo QR sera gerado em instantes.");
        setStatus("disconnected");
        setQrCode(null);
        setShowQr(false);
        loadEvents(true);
      } else {
        setFeedback("Nao foi possivel desconectar.");
      }
    } catch (error) {
      setFeedback("Erro ao desconectar. Verifique a conexao.");
    }
  };

  const statusDetail = statusCopy[status];
  const statusIcon =
    status === "connected" ? (
      <FaCheckCircle className="text-green-500" />
    ) : status === "connecting" ? (
      <FaQrcode className="text-yellow-500" />
    ) : status === "loading" ? (
      <FaPlug className="text-slate-500" />
    ) : (
      <FaUnlink className="text-red-500" />
    );

  return (
    <div className="section-card mx-auto mt-6 flex w-full max-w-3xl flex-col gap-6">
      <div>
        <h2 className="section-title">WhatsApp oficial</h2>
        <p className="section-subtitle">
          Monitore a sessao, gere novos QR codes e acompanhe os eventos em tempo real.
        </p>
      </div>

      <div className="status-panel">
        <div className="status-icon">{statusIcon}</div>
        <div>
          <div className="status-title">{statusDetail.label}</div>
          <div className="status-helper">{statusDetail.helper}</div>
        </div>
      </div>

      {hasQr && status !== "connected" && (
        <div className="status-hint">
          QR code ativo no servidor. Clique em "Conectar ao WhatsApp" para exibir e escanear.
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        {status === "connected" ? (
          <button className="btn-outline flex-1" onClick={disconnect}>
            <FaUnlink /> Desconectar
          </button>
        ) : (
          <button className="btn-accent flex-1" onClick={connectWhatsapp}>
            <FaPlug /> Conectar ao WhatsApp
          </button>
        )}
        <button className="btn-ghost sm:min-w-[140px]" onClick={() => loadStatus()}>
          Atualizar status
        </button>
      </div>

      {feedback && <div className="status-badge">{feedback}</div>}

      <div className="log-panel">
        <div className="log-header">
          <h3>Eventos recentes</h3>
          <span>{initializing ? "gerando QR..." : "atualizacao automatica"}</span>
        </div>
        <div className="log-body">
          {events.length === 0 ? (
            <p className="log-empty">Nenhum evento registrado ate agora.</p>
          ) : (
            events
              .slice()
              .reverse()
              .map((entry) => {
                const details = resolveMeta(entry);
                return (
                  <div
                    key={`${entry.time}-${entry.message}`}
                    className={`log-item log-${entry.type}`}
                  >
                    <span className="log-time">{formatClock(entry.time)}</span>
                    <span className="log-message">
                      {entry.message}
                      {details ? <span className="log-meta"> — {details}</span> : null}
                    </span>
                  </div>
                );
              })
          )}
        </div>
      </div>

      {showQr && qrCode && (
        <div className="qr-overlay" role="dialog" aria-modal="true">
          <div className="qr-modal">
            <button
              className="qr-close"
              onClick={() => setShowQr(false)}
              aria-label="Fechar"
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


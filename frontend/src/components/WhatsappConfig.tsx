import { useCallback, useEffect, useRef, useState } from "react";
import { FaPlug, FaUnlink } from "react-icons/fa";

type Status = "loading" | "connected" | "disconnected";

type EventEntry = {
  time: number;
  type: string;
  message: string;
};

export default function WhatsappConfig() {
  const [status, setStatus] = useState<Status>("loading");
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const statusPollRef = useRef<number | null>(null);
  const eventsPollRef = useRef<number | null>(null);
  const lastEventTimeRef = useRef<number>(0);
  const autoFetchingRef = useRef(false);

  const botApiUrl =
    import.meta.env.VITE_BOT_API_URL || "https://bot-muzza-production-85df.up.railway.app";

  const loadStatus = useCallback(async () => {
    try {
      const resp = await fetch(`${botApiUrl}/api/whatsapp/status`);
      const data = await resp.json();
      const isConnected = Boolean(data.connected);
      setStatus(isConnected ? "connected" : "disconnected");
      if (isConnected) {
        setQrCode(null);
      }
      if (Array.isArray(data.recentEvents) && data.recentEvents.length) {
        const last = data.recentEvents[data.recentEvents.length - 1];
        if (typeof last?.time === "number") {
          lastEventTimeRef.current = Math.max(lastEventTimeRef.current, last.time);
        }
      }
    } catch {
      setStatus("disconnected");
    }
  }, [botApiUrl]);

  const fetchQrCode = useCallback(
    async (attemptsLeft: number, auto = false): Promise<void> => {
      try {
        const resp = await fetch(`${botApiUrl}/api/whatsapp/qrcode`);
        const data = await resp.json();
        if (data.qrCode) {
          setQrCode(data.qrCode);
          setMessage("Escaneie o QR code no aplicativo em ate dois minutos.");
          await loadStatus();
          return;
        }

        if (attemptsLeft > 0) {
          setTimeout(() => {
            fetchQrCode(attemptsLeft - 1, auto);
          }, 2000);
        } else if (!auto) {
          setMessage("Nao foi possivel gerar o QR code agora. Tente novamente.");
        }
      } catch {
        if (attemptsLeft > 0) {
          setTimeout(() => {
            fetchQrCode(attemptsLeft - 1, auto);
          }, 2000);
        } else if (!auto) {
          setMessage("Nao foi possivel gerar o QR code. Verifique a conexao.");
        }
      }
    },
    [botApiUrl, loadStatus]
  );

  const connect = useCallback(
    async (auto = false) => {
      setMessage(auto ? "Novo QR code detectado. Atualizando..." : "Gerando QR code...");
      setQrCode(null);
      fetchQrCode(15, auto);
    },
    [fetchQrCode]
  );

  const disconnect = useCallback(async () => {
    setMessage("");
    setQrCode(null);
    try {
      await fetch(`${botApiUrl}/api/whatsapp/logout`, { method: "POST" });
      setStatus("disconnected");
      setMessage("Sessao desconectada. Gere um novo QR quando precisar.");
    } catch {
      setMessage("Erro ao desconectar. Verifique a conexao.");
    }
  }, [botApiUrl]);

  const pollEvents = useCallback(async () => {
    try {
      const since = lastEventTimeRef.current ? `?since=${lastEventTimeRef.current}` : "";
      const resp = await fetch(`${botApiUrl}/api/whatsapp/events${since}`);
      const data = await resp.json();
      const incoming: EventEntry[] = Array.isArray(data.events) ? data.events : [];
      if (!incoming.length) {
        return;
      }

      const latest = incoming[incoming.length - 1];
      if (typeof latest?.time === "number") {
        lastEventTimeRef.current = Math.max(lastEventTimeRef.current, latest.time);
      }

      const hasQrEvent = incoming.some((entry) => entry.type === "qr");
      const hasConnectedEvent = incoming.some(
        (entry) => entry.type === "info" && entry.message?.includes("WhatsApp conectado")
      );

      if (hasConnectedEvent) {
        loadStatus();
      }

      if (hasQrEvent && status !== "connected" && !autoFetchingRef.current) {
        autoFetchingRef.current = true;
        connect(true).finally(() => {
          autoFetchingRef.current = false;
        });
      }
    } catch {
      /* swallow polling errors */
    }
  }, [botApiUrl, connect, loadStatus, status]);

  useEffect(() => {
    loadStatus();
    pollEvents();

    statusPollRef.current = window.setInterval(loadStatus, 6000);
    eventsPollRef.current = window.setInterval(pollEvents, 4000);

    return () => {
      if (statusPollRef.current) window.clearInterval(statusPollRef.current);
      if (eventsPollRef.current) window.clearInterval(eventsPollRef.current);
    };
  }, [loadStatus, pollEvents]);

  return (
    <div className="section-card mx-auto mt-6 w-full max-w-md space-y-6 text-center">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-slate-900">WhatsApp</h2>
        <p className="text-sm text-slate-500">
          {status === "connected" ? "Sessao ativa." : "Sessao desconectada."}
        </p>
      </div>

      <div className="flex justify-center">
        {status === "connected" ? (
          <button className="btn-outline min-w-[200px]" onClick={disconnect}>
            <FaUnlink /> Encerrar sessao
          </button>
        ) : (
          <button className="btn-qr min-w-[200px]" onClick={() => connect(false)}>
            <FaPlug /> Gerar QR code
          </button>
        )}
      </div>

      {message && <p className="text-xs text-slate-500">{message}</p>}

      <div className="qr-frame">
        {qrCode ? (
          <img src={qrCode} alt="QR code do WhatsApp" className="qr-image" />
        ) : (
          <span className="qr-placeholder">
            {status === "connected" ? "Conectado" : "QR code aguardando geracao"}
          </span>
        )}
      </div>
    </div>
  );
}

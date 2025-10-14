import { useEffect, useRef, useState } from "react";
import { FaPlug, FaUnlink } from "react-icons/fa";

type Status = "loading" | "connected" | "disconnected";

export default function WhatsappConfig() {
  const [status, setStatus] = useState<Status>("loading");
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const pollRef = useRef<number | null>(null);

  const botApiUrl =
    import.meta.env.VITE_BOT_API_URL || "https://bot-muzza-production-85df.up.railway.app";

  const loadStatus = async () => {
    try {
      const resp = await fetch(`${botApiUrl}/api/whatsapp/status`);
      const data = await resp.json();
      const isConnected = Boolean(data.connected);
      setStatus(isConnected ? "connected" : "disconnected");
      if (isConnected) {
        setQrCode(null);
      }
    } catch {
      setStatus("disconnected");
    }
  };

  useEffect(() => {
    loadStatus();
    pollRef.current = window.setInterval(loadStatus, 6000);
    return () => {
      if (pollRef.current) window.clearInterval(pollRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connect = async () => {
    setMessage("Gerando QR code. Aguarde alguns segundos...");
    setQrCode(null);

    const attempt = async (remaining: number) => {
      try {
        const resp = await fetch(`${botApiUrl}/api/whatsapp/qrcode`);
        const data = await resp.json();
        if (data.qrCode) {
          setQrCode(data.qrCode);
          setMessage("Escaneie o QR code no aplicativo em ate dois minutos.");
          await loadStatus();
          return;
        }
        if (remaining > 0) {
          setTimeout(() => attempt(remaining - 1), 2000);
        } else {
          setMessage("Nao foi possivel gerar o QR code agora. Tente novamente.");
        }
      } catch {
        if (remaining > 0) {
          setTimeout(() => attempt(remaining - 1), 2000);
        } else {
          setMessage("Nao foi possivel gerar o QR code. Verifique a conexao.");
        }
      }
    };

    attempt(15);
  };

  const disconnect = async () => {
    setMessage("");
    setQrCode(null);
    try {
      await fetch(`${botApiUrl}/api/whatsapp/logout`, { method: "POST" });
      setStatus("disconnected");
      setMessage("Sessao desconectada. Gere um novo QR quando precisar.");
    } catch {
      setMessage("Erro ao desconectar. Verifique a conexao.");
    }
  };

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
          <button className="btn-qr min-w-[200px]" onClick={connect}>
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

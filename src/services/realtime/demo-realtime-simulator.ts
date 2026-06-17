import { REALTIME_EVENTS, type RealtimeEventPayload } from "@/services/realtime/realtime-events";

const DEMO_SCENARIOS: RealtimeEventPayload[] = [
  {
    event: REALTIME_EVENTS.PRODUCT_CREATED,
    data: {
      title: "Produto criado (tempo real)",
      description: "Webcam HD foi adicionada ao catálogo via evento simulado.",
    },
  },
  {
    event: REALTIME_EVENTS.PRODUCT_UPDATED,
    data: {
      title: "Produto atualizado (tempo real)",
      description: "Teclado Mecânico teve preço revisado em tempo real.",
    },
  },
  {
    event: REALTIME_EVENTS.CATEGORY_CREATED,
    data: {
      title: "Categoria criada (tempo real)",
      description: 'Categoria "Acessórios" criada via evento simulado.',
    },
  },
  {
    event: REALTIME_EVENTS.STOCK_MOVEMENT_CREATED,
    data: {
      title: "Movimentação registrada (tempo real)",
      description: "Entrada de 12 unidades registrada no estoque.",
    },
  },
  {
    event: REALTIME_EVENTS.AUDIT_LOG_CREATED,
    data: {
      title: "Log de auditoria (tempo real)",
      description: "Nova ação UPDATE registrada na auditoria.",
    },
  },
  {
    event: REALTIME_EVENTS.LOW_STOCK_ALERT,
    data: {
      title: "Alerta de estoque baixo",
      description: "Cadeira Ergonômica Pro atingiu o estoque mínimo.",
    },
  },
  {
    event: REALTIME_EVENTS.NOTIFICATION_CREATED,
    data: {
      title: "Atualização do sistema",
      description: "Evento de notificação recebido em tempo real.",
    },
  },
];

function randomIntervalMs(): number {
  return 20_000 + Math.floor(Math.random() * 10_001);
}

function pickScenario(): RealtimeEventPayload {
  const scenario = DEMO_SCENARIOS[Math.floor(Math.random() * DEMO_SCENARIOS.length)];

  return {
    ...scenario,
    timestamp: new Date().toISOString(),
  };
}

/** Simula eventos realtime em modo demo / fallback de desenvolvimento. */
export function startDemoRealtimeSimulator(
  onEvent: (payload: RealtimeEventPayload) => void,
): () => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let disposed = false;

  const scheduleNext = () => {
    if (disposed) return;

    timeoutId = setTimeout(() => {
      onEvent(pickScenario());
      scheduleNext();
    }, randomIntervalMs());
  };

  scheduleNext();

  return () => {
    disposed = true;
    if (timeoutId) clearTimeout(timeoutId);
  };
}

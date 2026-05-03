interface BaleWebApp {
  ready(): void;
  expand(): void;
  close(): void;
  sendData(data: string): void;
  initDataUnsafe?: {
    user?: { id: number; first_name?: string; username?: string };
    query_id?: string;
  };
}

interface Window {
  Bale?: { WebApp: BaleWebApp };
}

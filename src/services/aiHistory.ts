export interface AIHistoryItem {
  id: string;
  service: string;
  endpoint: string;
  wallet: string;
  timestamp: string;
  paymentVerified: boolean;
  price: string;
  network: string;
  input: Record<string, unknown>;
  result: string;
}

const STORAGE_KEY =
  "skillpay_ai_history";

export function getAIHistory(): AIHistoryItem[] {
  try {
    const stored =
      localStorage.getItem(
        STORAGE_KEY
      );

    if (!stored) {
      return [];
    }

    const parsed =
      JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed as AIHistoryItem[];
  } catch (error) {
    console.error(
      "Unable to read AI history:",
      error
    );

    return [];
  }
}

export function saveAIHistory(
  item: Omit<AIHistoryItem, "id">
): AIHistoryItem {
  const history =
    getAIHistory();

  const newItem: AIHistoryItem = {
    ...item,
    id:
      `${Date.now()}-` +
      Math.random()
        .toString(36)
        .slice(2, 9),
  };

  const updatedHistory = [
    newItem,
    ...history,
  ].slice(0, 50);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      updatedHistory
    )
  );

  return newItem;
}

export function deleteAIHistory(
  id: string
): void {
  const history =
    getAIHistory();

  const updatedHistory =
    history.filter(
      (item) =>
        item.id !== id
    );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      updatedHistory
    )
  );
}

export function clearAIHistory(): void {
  localStorage.removeItem(
    STORAGE_KEY
  );
}
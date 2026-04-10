export type AssetStatus = "ACTIVE" | "RETIRED" | "MAINTENANCE";

export interface Asset {
  id?: string;
  name: string;
  assetType: string;
  serialNumber?: string | null;
  status: AssetStatus;
  assignedTo?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

const base = import.meta.env.VITE_API_BASE ?? "http://localhost:8080";

async function handle(res: Response): Promise<void> {
  if (!res.ok) {
    const text = await res.text();
    let msg = text;
    try {
      const j = JSON.parse(text) as { error?: string };
      if (j.error) msg = j.error;
    } catch {
      /* use text */
    }
    throw new Error(msg || res.statusText);
  }
}

export async function listAssets(): Promise<Asset[]> {
  const res = await fetch(`${base}/api/assets`);
  await handle(res);
  return res.json() as Promise<Asset[]>;
}

export async function createAsset(body: Omit<Asset, "id" | "createdAt" | "updatedAt">): Promise<Asset> {
  const res = await fetch(`${base}/api/assets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  await handle(res);
  return res.json() as Promise<Asset>;
}

export async function deleteAsset(id: string): Promise<void> {
  const res = await fetch(`${base}/api/assets/${id}`, { method: "DELETE" });
  await handle(res);
}

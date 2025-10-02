import type { 
  LoadStampsResponse, 
  LoadStampsRequest,
  SaveStampsRequest, 
  SaveStampsResponse 
} from "../../../shared/types/request-response-schemas";

class StampsApiClient {
  private baseUrl = "/api/stamps";

  async loadStamps(): Promise<LoadStampsResponse> {
    const response = await fetch(`${this.baseUrl}/load`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to load stamps");
    return response.json();
  }

  async saveStamps(
    changes: SaveStampsRequest["changes"]
  ): Promise<SaveStampsResponse> {
    const response = await fetch(`${this.baseUrl}/save`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ changes }),
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to save stamps changes");
    return response.json();
  }
}

export const stampsApiClient = new StampsApiClient();
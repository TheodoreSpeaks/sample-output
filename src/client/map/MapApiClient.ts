import type { 
  LoadMapResponse, 
  LoadMapRequest,
  SaveMapRequest, 
  SaveMapResponse 
} from "../../../shared/types/request-response-schemas";

class MapApiClient {
  private baseUrl = "/api/map";

  async loadMap(): Promise<LoadMapResponse> {
    const response = await fetch(`${this.baseUrl}/load`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to load map");
    return response.json();
  }

  async saveMap(
    changes: SaveMapRequest["changes"]
  ): Promise<SaveMapResponse> {
    const response = await fetch(`${this.baseUrl}/save`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ changes }),
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to save map changes");
    return response.json();
  }
}

export const mapApiClient = new MapApiClient();
import type { 
  LoadLocationResponse, 
  LoadLocationRequest,
  SaveLocationRequest, 
  SaveLocationResponse 
} from "../../../shared/types/request-response-schemas";

class LocationApiClient {
  private baseUrl = "/api/location";

  async loadLocation(locationId: string): Promise<LoadLocationResponse> {
    const response = await fetch(`${this.baseUrl}/load/${locationId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to load location");
    return response.json();
  }

  async saveLocation(
    locationId: string,
    changes: SaveLocationRequest["changes"]
  ): Promise<SaveLocationResponse> {
    const response = await fetch(`${this.baseUrl}/save/${locationId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ changes }),
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to save location changes");
    return response.json();
  }
}

export const locationApiClient = new LocationApiClient();
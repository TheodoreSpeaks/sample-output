import type { 
  LoadAdminResponse, 
  LoadAdminRequest,
  SaveAdminRequest, 
  SaveAdminResponse 
} from "../../../shared/types/request-response-schemas";

class AdminApiClient {
  private baseUrl = "/api/admin";

  async loadAdmin(): Promise<LoadAdminResponse> {
    const response = await fetch(`${this.baseUrl}/load`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to load admin");
    return response.json();
  }

  async saveAdmin(
    changes: SaveAdminRequest["changes"]
  ): Promise<SaveAdminResponse> {
    const response = await fetch(`${this.baseUrl}/save`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ changes }),
      credentials: "include",
    });

    if (!response.ok) throw new Error("Failed to save admin changes");
    return response.json();
  }
}

export const adminApiClient = new AdminApiClient();
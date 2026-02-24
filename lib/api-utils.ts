import { toast } from "sonner";

export type ApiError = {
  type: 
    | "network" 
    | "database" 
    | "server" 
    | "not_found" 
    | "validation"
    | "timeout"
    | "permission"
    | "conflict"
    | "rate_limit"
    | "unknown";
  message: string;
  status?: number;
  field?: string; // Для validation errors
  details?: any;
};

export class ApiClient {
  private baseUrl: string;
  private timeout: number;

  constructor(baseUrl: string = "/api", timeout: number = 30000) {
    this.baseUrl = baseUrl;
    this.timeout = timeout;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      let error: ApiError;

      switch (response.status) {
        case 400:
          error = {
            type: "validation",
            message: errorData.message || "Некорректные данные",
            status: 400,
            field: errorData.field,
            details: errorData.details,
          };
          break;

        case 401:
          error = {
            type: "permission",
            message: "Необходима авторизация",
            status: 401,
          };
          break;

        case 403:
          error = {
            type: "permission",
            message: errorData.message || "Недостаточно прав для выполнения операции",
            status: 403,
          };
          break;

        case 404:
          error = {
            type: "not_found",
            message: errorData.message || "Ресурс не найден",
            status: 404,
          };
          break;

        case 409:
          error = {
            type: "conflict",
            message: errorData.message || "Конфликт данных. Возможно, устройство уже существует",
            status: 409,
          };
          break;

        case 429:
          error = {
            type: "rate_limit",
            message: errorData.message || "Слишком много запросов. Попробуйте позже",
            status: 429,
          };
          break;

        case 500:
        case 502:
        case 503:
        case 504:
          error = {
            type: response.status === 504 ? "timeout" : "server",
            message: errorData.message || "Ошибка сервера",
            status: response.status,
          };
          break;

        default:
          error = {
            type: "unknown",
            message: errorData.message || "Произошла неизвестная ошибка",
            status: response.status,
          };
      }

      throw error;
    }

    return response.json();
  }

  private async fetchWithTimeout(
    url: string,
    options: RequestInit
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error: any) {
      clearTimeout(timeoutId);
      
      if (error.name === "AbortError") {
        throw {
          type: "timeout",
          message: "Превышено время ожидания ответа от сервера",
        } as ApiError;
      }
      
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    try {
      const response = await this.fetchWithTimeout(
        `${this.baseUrl}${endpoint}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return this.handleResponse<T>(response);
    } catch (error: any) {
      if (error.type) {
        throw error;
      }

      throw {
        type: "network",
        message: "Нет подключения к серверу",
      } as ApiError;
    }
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    try {
      const response = await this.fetchWithTimeout(
        `${this.baseUrl}${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      return this.handleResponse<T>(response);
    } catch (error: any) {
      if (error.type) {
        throw error;
      }

      throw {
        type: "network",
        message: "Нет подключения к серверу",
      } as ApiError;
    }
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    try {
      const response = await this.fetchWithTimeout(
        `${this.baseUrl}${endpoint}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      return this.handleResponse<T>(response);
    } catch (error: any) {
      if (error.type) {
        throw error;
      }

      throw {
        type: "network",
        message: "Нет подключения к серверу",
      } as ApiError;
    }
  }

  async delete<T>(endpoint: string): Promise<T> {
    try {
      const response = await this.fetchWithTimeout(
        `${this.baseUrl}${endpoint}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return this.handleResponse<T>(response);
    } catch (error: any) {
      if (error.type) {
        throw error;
      }

      throw {
        type: "network",
        message: "Нет подключения к серверу",
      } as ApiError;
    }
  }
}

// Показать toast в зависимости от типа ошибки
export function showErrorToast(error: ApiError) {
  switch (error.type) {
    case "network":
      toast.error("Ошибка сети", {
        description: error.message,
        action: {
          label: "Повторить",
          onClick: () => window.location.reload(),
        },
      });
      break;

    case "database":
      toast.error("Ошибка базы данных", {
        description: error.message,
      });
      break;

    case "server":
      toast.error("Ошибка сервера", {
        description: error.message,
        action: {
          label: "Повторить",
          onClick: () => window.location.reload(),
        },
      });
      break;

    case "timeout":
      toast.error("Превышено время ожидания", {
        description: error.message,
        action: {
          label: "Повторить",
          onClick: () => window.location.reload(),
        },
      });
      break;

    case "validation":
      toast.error("Ошибка валидации", {
        description: error.message,
      });
      break;

    case "permission":
      toast.error("Недостаточно прав", {
        description: error.message,
      });
      break;

    case "conflict":
      toast.warning("Конфликт данных", {
        description: error.message,
      });
      break;

    case "rate_limit":
      toast.warning("Слишком много запросов", {
        description: error.message,
      });
      break;

    case "not_found":
      toast.warning("Не найдено", {
        description: error.message,
      });
      break;

    default:
      toast.error("Ошибка", {
        description: error.message,
      });
  }
}

// Create singleton instance
export const apiClient = new ApiClient();
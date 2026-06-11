import axios, { AxiosInstance, AxiosError } from 'axios';
import { SignResponse, CheckResponse, CreateResponse, ApiError } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  private handleError(error: unknown): string {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiError>;
      if (axiosError.response?.data?.error) {
        return axiosError.response.data.error;
      }
      return axiosError.message;
    }
    return 'Произошла неизвестная ошибка';
  }

  async sign(name: string): Promise<SignResponse> {
    try {
      const response = await this.axiosInstance.post<SignResponse>('/sign', { name });
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async check(name: string): Promise<CheckResponse> {
    try {
      const response = await this.axiosInstance.post<CheckResponse>('/check', { name });
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async create(name: string, surname: string): Promise<CreateResponse> {
    try {
      const response = await this.axiosInstance.post<CreateResponse>('/create', { name, surname });
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async addPet(index: number, petName: string): Promise<any> {
    try {
      const response = await this.axiosInstance.post('/pet', { index, petName });
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }

  async addColors(index: number, colors: string[]): Promise<any> {
    try {
      const response = await this.axiosInstance.post('/colors', { index, colors });
      return response.data;
    } catch (error) {
      throw new Error(this.handleError(error));
    }
  }
}

export default new ApiService();
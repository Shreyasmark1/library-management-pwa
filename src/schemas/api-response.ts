interface ApiResponseProps {
  status?: boolean;
  message?: string;
  data?: any;
}

export class ApiResponse {
  readonly status: boolean;
  readonly message: string;
  readonly data: any;

  constructor({ status = false, message = "Something went wrong", data = null }: ApiResponseProps) {
    this.status = status;
    this.message = message;
    this.data = data;
  }

  get isSuccess() {
    return this.status === true;
  }

  get isUnSuccess() {
    return !this.isSuccess;
  }

  static send(data: any) {
    return new ApiResponse({ status: true, message: "Request complete successfully", data });
  }
}
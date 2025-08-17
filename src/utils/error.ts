export class CustomError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'CustomError';
  }
}

export const handleError = (error: Error) => {
  console.error(error);
  return { message: error.message };
};
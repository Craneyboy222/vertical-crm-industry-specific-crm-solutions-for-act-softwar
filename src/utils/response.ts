export const createSuccessResponse = (data: any) => ({ success: true, data });
export const createErrorResponse = (error: string) => ({ success: false, error });
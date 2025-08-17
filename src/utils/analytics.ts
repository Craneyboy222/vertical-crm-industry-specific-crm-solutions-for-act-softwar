export const trackEvent = (event: string, properties: Record<string, any>) => {
  console.log(`Tracking event: ${event}`, properties);
};

export const logPageView = (page: string) => {
  console.log(`Logging page view: ${page}`);
};
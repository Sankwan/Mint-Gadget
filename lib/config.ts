// Feature flags and configuration
export const config = {
  // Set this to false to use live Sanity CMS data
  useMockData: process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true',
};
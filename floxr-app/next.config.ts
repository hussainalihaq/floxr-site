import type { NextConfig } from "next";

// The HR app is retired. Its code is kept, but its pages and APIs are not
// reachable. Temporary redirects, so it can be brought back if needed.
const RETIRED = [
  '/login', '/signup', '/forgot-password', '/reset-password', '/auth/:path*',
  '/analytics', '/attendance', '/dashboard/:path*', '/employees/:path*', '/equipment',
  '/integrations', '/leave', '/onboarding/:path*', '/payroll', '/settings/:path*',
  '/my-attendance', '/my-dashboard', '/my-leave', '/my-payslips',
  '/api/auth/:path*', '/api/companies/:path*', '/api/company/:path*', '/api/dashboard/:path*',
  '/api/departments', '/api/employees/:path*', '/api/equipment/:path*',
  '/api/leave-requests/:path*', '/api/me', '/api/payroll/:path*',
  '/api/timesheets/:path*', '/api/users/:path*',
];

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  async redirects() {
    return [
      { source: '/contact', destination: '/#request', permanent: true },
      { source: '/audit', destination: '/#request', permanent: true },
      { source: '/work', destination: '/about', permanent: true },
      { source: '/capabilities', destination: '/', permanent: true },
      { source: '/careers', destination: '/', permanent: true },
      { source: '/lab/:path*', destination: '/', permanent: true },
      ...RETIRED.map((source) => ({ source, destination: '/', permanent: false })),
    ];
  },
};

export default nextConfig;

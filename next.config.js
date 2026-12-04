/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["pdfjs-dist", "tesseract.js", "browser-image-compression", "qpdf-wasm", "pptxgenjs"],
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        https: false,
        http: false,
        path: false,
        stream: false,
        crypto: false,
        os: false,
        child_process: false,
        zlib: false,
      };
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^node:/, (resource) => {
          resource.request = resource.request.replace(/^node:/, "");
        })
      );
    }
    return config;
  },
  async redirects() {
    return [
      {
        source: "/pdf-to-ppt",
        destination: "/pdf-to-powerpoint",
        permanent: true,
      },
      {
        source: "/ppt-to-pdf",
        destination: "/powerpoint-to-pdf",
        permanent: true,
      },
      {
        source: "/gpa-calculator-pakistan",
        destination: "/gpa-calculator/pakistan",
        permanent: true,
      },
      {
        source: "/fast-gpa-scale",
        destination: "/gpa-calculator/fast",
        statusCode: 301,
      },
      {
        source: "/nust-gpa-scale",
        destination: "/gpa-calculator/nust",
        statusCode: 301,
      },
      {
        source: "/merit-calculator/nust",
        destination: "/nust/aggregate-calculator",
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/v1/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "credentialless",
          },
        ],
      },
    ];
  },
};

export default nextConfig;


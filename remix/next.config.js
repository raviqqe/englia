import configuration from "@dictionary/application/configuration";

/** @type {import('next').NextConfig} */
const nextConfiguration = {
  redirects: () => [
    {
      source: "/.well-known/microsoft-identity-association",
      destination: "/.well-known/microsoft-identity-association.json",
      permanent: true,
    },
  ],
  rewrites: () => ({
    fallback: [
      {
        source: "/__/auth/:path*",
        destination: `https://${configuration.firebase.proxyAuthDomain}/__/auth/:path*`,
      },
    ],
  }),
};

export default nextConfiguration;

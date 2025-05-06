import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const distOut = isProd ? `${process.env.NEXT_PUBLIC_DIST_DIR}` : '.next';
const pathSite = isProd ? `${process.env.NEXT_PUBLIC_SITE_PATH ?? ''}` : '';


const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_PATH_IMAGES: process.env.NEXT_PUBLIC_PATH_IMAGES,
    NEXT_PUBLIC_PATH_SITE: pathSite,
    NEXT_PUBLIC_PATH_CATEGORY: process.env.NEXT_PUBLIC_PATH_CATEGORY,
    NEXT_PUBLIC_PATH_PRODUCTO: process.env.NEXT_PUBLIC_PATH_PRODUCTO,
    NEXT_HOST: process.env.NEXT_HOST,
    NEXT_WHATSAPP : process.env.NEXT_PUBLIC_WHATSAPP,
    NEXT_PATH_FILES: process.env.PATH_FILES,
    NEXT_PAGINATION: process.env.PAGINATION,
    NEXT_PAGINATION_SMALL: process.env.PAGINATION_SMALL,
    NEXT_LEN_BANNER_PROD: process.env.LEN_BANNER_PROD,
    NEXT_LEN_GRID_PROD: process.env.LEN_GRID_PROD,
    IS_PROD:`${isProd}`,
    NEXT_PHONE_VITRINEAME: process.env.PHONE_VITRINEAME,
    NEXT_NAME_VITRINEAME: process.env.NAME_VITRINEAME,
    NEXT_THEME: process.env.THEME_VITRINEAME,
    NEXT_LOGO: process.env.LOGO_VITRINEAME,
  },
  /* config options here */
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: `./image-loader.js`,
  },
  basePath: isProd ? `${process.env.NEXT_PUBLIC_SITE_PATH ?? ''}` : '',
  distDir: distOut,
  assetPrefix: isProd ? `${process.env.NEXT_PUBLIC_SITE_SUBDIRECTORY ?? ''}` : '',
  reactStrictMode: false,
};

export default nextConfig;

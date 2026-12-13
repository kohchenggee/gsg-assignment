
const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

module.exports = {
  output: {
    path: join(__dirname, 'dist'),
    clean: true,
    ...(process.env.NODE_ENV !== 'production' && {
      devtoolModuleFilenameTemplate: '[absolute-resource-path]',
    }),
  },
  externals: [
    ({ request }, callback) => {
      if (!request) return callback();

      if (request === '@org/api-database/prisma-module' ||
          request.includes('/libs/api/database/dist/lib/prisma.module.') ||
          request.includes('/libs/api/database/src/lib/prisma.module.')) {
        return callback(null, 'commonjs @org/api-database/prisma-module');
      }

      if (request === '@org/api-database/prisma-service' ||
          request.includes('/libs/api/database/dist/lib/prisma.service.') ||
          request.includes('/libs/api/database/src/lib/prisma.service.')) {
        return callback(null, 'commonjs @org/api-database/prisma-service');
      }

      if (request.includes('/libs/api/database/dist/generated/prisma/') ||
          request.includes('/libs/api/database/src/generated/prisma/')) {
        const relativePath = request
          .replace(/.*\/generated\/prisma\//, '')
          .replace(/\.ts$/, '.js');
        const externalPath = join(
          __dirname,
          '../../libs/api/database/dist/generated/prisma',
          relativePath,
        );
        return callback(null, `commonjs ${externalPath}`);
      }

      callback();
    },
  ],
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: false,
      sourceMap: true,
      externalDependencies: 'all',
      mergeExternals: true,
    }),
  ],
};

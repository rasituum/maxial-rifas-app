FROM node:24.22.0-bookworm-slim AS node

FROM ubuntu:26.04

RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
    build-essential meson ninja-build pkg-config python3 ca-certificates curl xz-utils \
    libglib2.0-dev libexpat1-dev libjpeg-turbo8-dev libpng-dev zlib1g-dev \
    libheif-dev libheif-plugin-libde265 libimagequant-dev libexif-dev \
    && rm -rf /var/lib/apt/lists/*
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx

RUN curl -fsSL https://github.com/libvips/libvips/releases/download/v8.18.7/vips-8.18.7.tar.xz -o /tmp/vips.tar.xz \
    && mkdir /tmp/vips && tar -xf /tmp/vips.tar.xz -C /tmp/vips --strip-components=1 \
    && meson setup /tmp/vips-build /tmp/vips --prefix=/opt/vips --libdir=lib \
       -Dauto_features=disabled -Dcplusplus=true -Djpeg=enabled -Dpng=enabled \
       -Dheif=enabled -Dimagequant=enabled -Dexif=enabled -Dzlib=enabled \
       -Dintrospection=disabled -Dexamples=false \
    && ninja -C /tmp/vips-build -j 4 install \
    && rm -rf /tmp/vips /tmp/vips-build /tmp/vips.tar.xz

ENV PKG_CONFIG_PATH=/opt/vips/lib/pkgconfig \
    LD_LIBRARY_PATH=/opt/vips/lib \
    SHARP_FORCE_GLOBAL_LIBVIPS=1
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts && npm explore sharp -- npm run build
COPY tsconfig.json ./
COPY src ./src
COPY assets ./assets
RUN npm run build && npm prune --omit=dev --ignore-scripts
CMD ["node", "dist/server.js"]

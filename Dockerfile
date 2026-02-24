FROM node:20-alpine

WORKDIR /app

# Copy the monorepo source code
COPY . .

# Install dependencies at the root (force resolving linux optional deps)
RUN rm -f package-lock.json && npm install

# Build only the vstbook application using Turbo
RUN npx turbo run build --filter=vstbook

EXPOSE 3000

# Start the application
CMD ["npm", "run", "start", "-w", "apps/vstbook"]

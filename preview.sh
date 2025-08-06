#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting Financial Tools App Preview...${NC}"

# Build and start the container
echo -e "${YELLOW}Building and starting Docker container...${NC}"
docker-compose up -d

echo -e "${GREEN}Financial Tools App is now running!${NC}"
echo -e "${GREEN}Access the application at: http://localhost:3000${NC}"
echo -e "${YELLOW}To view logs: docker-compose logs -f${NC}"
echo -e "${YELLOW}To stop the preview: docker-compose down${NC}"

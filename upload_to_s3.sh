#!/bin/bash

# Configuration Variables - EDIT THESE
BUCKET_NAME="YOUR_BUCKET_NAME_HERE"       # Replace with your actual bucket name
DIST_DIR="./out"                          # The directory containing your static export
AWS_PROFILE="default"                     # The AWS profile to use (configured in ~/.aws/credentials)
CLOUDFRONT_DISTRIBUTION_ID=""             # Leave empty if not using CloudFront, otherwise set your Distribution ID
REGION="us-east-1"                        # Optional: Specify region if needed

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Starting S3 deployment process...${NC}"

# 1. Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}Error: AWS CLI is not installed or not in your PATH.${NC}"
    echo "Please install it from: https://aws.amazon.com/cli/"
    exit 1
fi

# 2. Check if build directory exists
if [ ! -d "$DIST_DIR" ]; then
    echo -e "${RED}Error: Build directory '$DIST_DIR' not found.${NC}"
    echo "Please run your build script first (e.g., 'npm run build')."
    exit 1
fi

# 3. Confirm upload details
echo -e "Target Bucket: ${GREEN}$BUCKET_NAME${NC}"
echo -e "Source Directory: ${GREEN}$DIST_DIR${NC}"
echo -e "AWS Profile: ${GREEN}$AWS_PROFILE${NC}"
if [ -n "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo -e "CloudFront ID: ${GREEN}$CLOUDFRONT_DISTRIBUTION_ID${NC}"
fi
echo ""

# 4. Ask about deletion (clean upload)
SYNC_ARGS="--profile $AWS_PROFILE --cache-control max-age=31536000,public"
read -p "Do you want to delete files in S3 that are not in the build folder? (y/N) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Enabling --delete flag (Clean Upload)${NC}"
    SYNC_ARGS="$SYNC_ARGS --delete"
else
    echo -e "${YELLOW}Keeping extra files in S3 (No Deletion)${NC}"
fi

echo ""
read -p "Ready to upload? (y/N) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Upload cancelled.${NC}"
    exit 1
fi

# 5. Upload to S3
echo -e "${YELLOW}Syncing files to S3...${NC}"
aws s3 sync "$DIST_DIR" "s3://$BUCKET_NAME" $SYNC_ARGS

# Check exit code of aws command
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ S3 Upload completed successfully!${NC}"
else
    echo -e "${RED}❌ S3 Upload failed.${NC}"
    exit 1
fi

# 6. Invalidate CloudFront (if ID provided)
if [ -n "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo ""
    echo -e "${YELLOW}Invalidating CloudFront cache...${NC}"
    aws cloudfront create-invalidation \
        --profile "$AWS_PROFILE" \
        --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
        --paths "/*"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ CloudFront invalidation request sent!${NC}"
    else
        echo -e "${RED}❌ CloudFront invalidation failed.${NC}"
    fi
else
    echo ""
    echo -e "${YELLOW}Skipping CloudFront invalidation (no ID provided).${NC}"
fi


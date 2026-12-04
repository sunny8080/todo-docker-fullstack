
#!/bin/bash

set -e

# Read inputs passed as arguments
BUCKET="$1"
BUCKET_REGION="$2"
DIST_FOLDER="$3"

echo "Starting S3 deployment..."
echo "Bucket: $BUCKET"
echo "Region: $BUCKET_REGION"
echo "Build folder: $DIST_FOLDER"

# Validate build folder
if [ ! -d "$DIST_FOLDER" ]; then
  echo "Error: Build folder does not exist: $DIST_FOLDER"
  exit 1
fi

# Upload build files to S3
aws s3 sync "$DIST_FOLDER" "s3://$BUCKET" \
  --region "$BUCKET_REGION" \
  --delete

# Generate website URL
WEBSITE_URL="http://${BUCKET}.s3-website-${BUCKET_REGION}.amazonaws.com"

# Return output to GitHub Actions
echo "website-url=$WEBSITE_URL" >> "$GITHUB_OUTPUT"

echo "Deployment completed!"
echo "Website URL: $WEBSITE_URL"

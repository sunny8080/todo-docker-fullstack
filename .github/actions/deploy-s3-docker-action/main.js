import * as core from '@actions/core';
import * as exec from '@actions/exec';
// import * as github from '@actions/github';

async function run() {
  try {
    // get inputs
    const bucket = core.getInput('bucket', { required: true });
    const bucketRegion = core.getInput('bucket-region', { required: true });
    const distFolder = core.getInput('dist-folder', { required: true });

    // upload build files to S3

    // const s3URI = `s3://${bucket}`;
    // exec.exec(`aws s3 sync ${distFolder} ${s3URI} --region ${bucketRegion}`);

    await exec.exec('aws', ['s3', 'sync', distFolder, `s3://${bucket}`, '--region', bucketRegion, '--delete']);

    // Generate S3 static website URL
    const websiteURL = `http://${bucket}.s3-website-${bucketRegion}.amazonaws.com`;

    // Set action output
    core.setOutput('website-url', websiteURL); // echo "website-url=..." >> $GITHUB_OUTPUT

    core.info(`Deployment completed: ${websiteURL}`);
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();

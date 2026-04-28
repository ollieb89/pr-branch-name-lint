import * as core from '@actions/core';
import * as github from '@actions/github';
import { validateBranchName } from './validator';

async function run(): Promise<void> {
  try {
    const regexPattern = core.getInput('regex', { required: true });
    const ignoreBranches = core.getInput('ignore-branches').split(',').map(s => s.trim());
    
    const pullRequest = github.context.payload.pull_request;
    
    if (!pullRequest) {
      core.setFailed('This action only works on pull_request events.');
      return;
    }

    const branchName = pullRequest.head.ref;
    core.info(`Validating branch name: ${branchName}`);
    core.info(`Using regex: ${regexPattern}`);

    const result = validateBranchName(branchName, regexPattern, ignoreBranches);

    if (result.isValid) {
      core.info(result.message);
    } else {
      core.setFailed(result.message);
    }
  } catch (error) {
    if (error instanceof Error) {
      core.setFailed(error.message);
    }
  }
}

run();

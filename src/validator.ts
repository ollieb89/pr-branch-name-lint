export interface ValidationResult {
  isValid: boolean;
  message: string;
}

export function validateBranchName(
  branchName: string,
  regexPattern: string,
  ignoreBranches: string[]
): ValidationResult {
  if (ignoreBranches.includes(branchName)) {
    return {
      isValid: true,
      message: `Branch "${branchName}" is ignored.`
    };
  }

  const regex = new RegExp(regexPattern);
  const isValid = regex.test(branchName);

  if (isValid) {
    return {
      isValid: true,
      message: `Branch "${branchName}" matches the required pattern.`
    };
  } else {
    return {
      isValid: false,
      message: `Branch "${branchName}" does not match the required pattern: ${regexPattern}`
    };
  }
}

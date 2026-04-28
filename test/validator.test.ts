import { validateBranchName } from '../src/validator';

describe('validateBranchName', () => {
  const pattern = '^(feat|fix|docs|chore)/[a-z0-9-]+$';
  const ignore = ['main', 'master', 'develop'];

  it('validates correct branch names', () => {
    expect(validateBranchName('feat/add-login', pattern, ignore).isValid).toBe(true);
    expect(validateBranchName('fix/bug-123', pattern, ignore).isValid).toBe(true);
  });

  it('rejects incorrect branch names', () => {
    expect(validateBranchName('invalid-branch', pattern, ignore).isValid).toBe(false);
    expect(validateBranchName('FEAT/upper-case', pattern, ignore).isValid).toBe(false);
  });

  it('ignores specified branches', () => {
    expect(validateBranchName('main', pattern, ignore).isValid).toBe(true);
    expect(validateBranchName('master', pattern, ignore).isValid).toBe(true);
  });
});

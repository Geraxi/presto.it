type SpinnerSize = 'sm' | 'md' | 'lg';

export const Spinner = ({ size = 'md' }: { size?: SpinnerSize }): HTMLDivElement => {
  const sizeClasses: Record<SpinnerSize, string> = {
    sm: 'spinner-border-sm',
    md: '',
    lg: 'spinner-border-lg',
  };
  const sizeClass = sizeClasses[size];

  const spinner = document.createElement('div');
  spinner.className = `spinner-border ${sizeClass}`.trim();
  spinner.setAttribute('role', 'status');

  const visuallyHidden = document.createElement('span');
  visuallyHidden.className = 'visually-hidden';
  visuallyHidden.textContent = 'Loading...';

  spinner.appendChild(visuallyHidden);
  return spinner;
};
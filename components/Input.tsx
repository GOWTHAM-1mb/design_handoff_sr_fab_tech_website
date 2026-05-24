import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';

type FieldShellProps = {
  label: string;
  required?: boolean;
  optional?: boolean;
  help?: string;
  error?: string;
  full?: boolean;
  children: ReactNode;
  htmlFor?: string;
};

export function Field({ label, required, optional, help, error, full, children, htmlFor }: FieldShellProps) {
  return (
    <div className={`field${full ? ' field--full' : ''}`}>
      <label htmlFor={htmlFor}>
        {label}
        {required && <span className="req">·required</span>}
        {optional && !required && <span className="opt">·optional</span>}
      </label>
      {children}
      {help && !error && <span className="help">{help}</span>}
      {error && <span className="err" role="alert">{error}</span>}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input(props, ref) {
    return <input ref={ref} {...props} />;
  }
);

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea(props, ref) {
    return <textarea ref={ref} {...props} />;
  }
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select(props, ref) {
    return <select ref={ref} {...props} />;
  }
);

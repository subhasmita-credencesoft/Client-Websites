import 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        icon?: string;
        mode?: 'svg' | 'style' | 'bg';
        inline?: boolean;
        width?: string | number;
        height?: string | number;
        flip?: string;
        rotate?: string | number;
      };
    }
  }
}

export {};

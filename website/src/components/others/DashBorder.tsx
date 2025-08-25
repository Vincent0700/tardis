import { cx } from '@/utils/cx';

export const DashBorder = ({ 
  className,
  strokeColor = '#333', 
  strokeWidth = 3, 
  strokeDasharray = [5, 4]
}: DashBorder.Props) => {
  return (
    <svg className={cx('size-full absolute', className)}>
      <rect 
        x="0" y="0" width="100%" height="100%"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray.join(',')}
        fill="none"
      />
    </svg>
  );
}

export namespace DashBorder {

  export interface Props {
    className?: string;
    strokeColor?: string;
    strokeWidth?: number;
    strokeDasharray?: number[];
  }

}
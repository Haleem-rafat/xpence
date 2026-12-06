import classNames from 'classnames';

interface CirlceTailSpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  color?: 'primary' | 'secondary';
}

const CirlceTailSpinner: React.FC<CirlceTailSpinnerProps> = ({
  size = 'md',
  color = 'primary',
}) => {
  return (
    <span
      className={classNames(
        'inline-block max-h-full max-w-full',
        {
          'h-6 w-6': size === 'xs',
          'h-8 w-8': size === 'sm',
          'h-12 w-12': size === 'md',
          'h-16 w-16': size === 'lg',
          'h-[6rem] w-[6rem]': size === 'xl',
          'h-full w-full': size === 'full',
        },
        {
          'text-secondary-purple dark:text-secondary-light-blue': color === 'secondary',
          'text-primary-purple dark:text-secondary-light-blue': color === 'primary',
        },
      )}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        style={{ margin: 'auto', display: 'block' }}
        width="inherit"
        height="inherit"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid">
        <defs>
          <filter
            id="ldio-3akqchc0y23-filter"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
            colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={3} />
            <feComponentTransfer result="cutoff">
              <feFuncA type="linear" slope={60} intercept={-40} />
            </feComponentTransfer>
          </filter>
        </defs>
        <g filter="url(#ldio-3akqchc0y23-filter)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            repeatCount="indefinite"
            dur="3.0303030303030303s"
            values="0 50 50;360 50 50"
            keyTimes="0;1"
          />

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={0} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.7666666666666666 0 0.6666666666666666 1"
              repeatCount="indefinite"
            />
          </g>

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={3} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.6666666666666666 0 0.5666666666666667 1"
              repeatCount="indefinite"
            />
          </g>

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={6} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.5666666666666667 0 0.4666666666666667 1"
              repeatCount="indefinite"
            />
          </g>

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={9} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.4666666666666667 0 0.36666666666666664 1"
              repeatCount="indefinite"
            />
          </g>

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={12} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.3666666666666667 0 0.26666666666666666 1"
              repeatCount="indefinite"
            />
          </g>

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={15} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.26666666666666666 0 0.16666666666666666 1"
              repeatCount="indefinite"
            />
          </g>

          <g>
            <g transform="translate(50 20)">
              <circle cx={0} cy={0} r={18} fill="currentColor" transform="scale(0.5)" />
            </g>
            <animateTransform
              attributeName="transform"
              calcMode="spline"
              type="rotate"
              values="0 50 50;360 50 50"
              keyTimes="0;1"
              dur="1.0101010101010102"
              keySplines="0.16666666666666669 0 0.06666666666666667 1"
              repeatCount="indefinite"
            />
          </g>
        </g>
      </svg>
    </span>
  );
};

export default CirlceTailSpinner;

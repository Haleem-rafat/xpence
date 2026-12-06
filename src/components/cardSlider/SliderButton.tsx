type SliderButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

const SliderButton: React.FC<SliderButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`flex items-center justify-center rounded-md bg-white text-secondary-space-blue hover:bg-secondary-space-blue hover:text-white ${className}`}
      {...props}>
      {children}
    </button>
  );
};
export default SliderButton;

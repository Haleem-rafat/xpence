const PerksPane = () => {
  return (
    <iframe className="h-full w-full" src={process.env.REACT_APP_PERKS_URL} title="Perks Preview" />
  );
};

export default PerksPane;

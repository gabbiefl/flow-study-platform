import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="mx-auto max-w-(--content-width)">
      <Outlet />
    </div>
  );
};

export default RootLayout;
